/**
 * Copyright (c) 2025-2099 GitCoffee All Rights Reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import { createApp } from 'vue';
import { createPinia } from 'pinia';
import { createI18n } from 'vue-i18n';
import App from './App.vue';
import router from './router';
import DesignUI from '@gitcoffee-os/design-ui';
import { antDesignVueAdapter, registerAdapter, setCurrentAdapter } from '@gitcoffee-os/crudbot';
import { initApiClient, setTokenGetter, updateApiHeaders, mock } from '@gitcoffee-os/api';
import { configureAuth } from '@gitcoffee-os/auth';
import { createPassport } from '@gitcoffee-os/passport-ui';
import {
  getToken,
  getUserInfo,
  clearAuth
} from '@gitcoffee-os/pushreach-utils/auth';
import { useThemeStore, useAppSettingsStore, pushreachLocales } from '@gitcoffee-os/pushreach-ui';
const { mockService } = mock;

const i18n = createI18n({
  legacy: false,
  locale: 'zh-CN',
  fallbackLocale: 'en',
  messages: {
    zh: pushreachLocales.zh,
    en: pushreachLocales.en
  }
});

initApiClient({
  baseUrl: import.meta.env.VITE_API_BASE_URL || '/push',
  headers: { 'App-Id': import.meta.env.VITE_APP_ID || 'pushreach' },
  adapterType: 'fetch',
  autoDetect: true
});

setTokenGetter(() => getToken() || null);
const token = getToken();
if (token) updateApiHeaders({ Authorization: `Bearer ${token}` });

if (
  import.meta.env.DEV &&
  (import.meta.env.VITE_DATA_SOURCE || 'mock') === 'mock'
) {
  mockService.enable({ delay: 200 });
}

configureAuth({
  loginUrl: '/auth/login',
  homeUrl: '/',
  loadUserInfoHandler: async () => {
    const user = getUserInfo();
    return user
      ? { ...user, name: user.nickname || user.username, roles: [], permissions: [] }
      : null;
  },
  logoutHandler: async () => clearAuth()
});

const app = createApp(App);
const pinia = createPinia();

// crudbot 适配器：统一使用 ant-design-vue 渲染 CrudManager/DynamicForm
registerAdapter(antDesignVueAdapter);
setCurrentAdapter('ant-design-vue');

app.use(pinia);
app.use(router);
app.use(i18n);
app.use(DesignUI as any);

// Passport 品牌化登录插件
app.use(
  createPassport({
    template: 'tech',
    layout: 'split',
    brand: {
      name: 'PushReach',
      title: '欢迎来到',
      highlight: '推达',
      subtitle: '全渠道消息推送平台，推送必达，推达搞定',
      features: ['全渠道推送', '智能路由', '模板管理', '数据看板']
    },
    routes: {
      login: '/login',
      register: '/register',
      forgotPassword: '/forgot-password',
      home: '/'
    },
    socialProviders: [
      { type: 'weixin', label: '微信' },
    { type: 'dingtalk', label: '钉钉' },
    { type: 'lark', label: '飞书' }
    ],
    mock: import.meta.env.DEV && (import.meta.env.VITE_DATA_SOURCE || 'mock') === 'mock'
  })
);

const themeStore = useThemeStore(pinia);
themeStore.init();
const settingsStore = useAppSettingsStore(pinia);
settingsStore.init();
i18n.global.locale.value = (settingsStore.locale as any) || 'zh-CN';

app.mount('#app');
