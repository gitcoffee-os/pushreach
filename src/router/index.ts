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
import { createRouter, createWebHistory } from 'vue-router';
import type { Component } from 'vue';
import {
  PushMainLayout,
  PushDashboard,
  PushMessageSend,
  PushMessageRecords,
  PushMessageDetail,
  PushTemplateList,
  PushTemplateEditor,
  PushRouteRuleList,
  PushChannelList,
  PushChannelDetail,
  PushAnalytics,
  PushSettings,
  PushLogin,
  PushRegister,
  PushForgotPassword,
  PushNotFound,
  flatNavItems
} from '@gitcoffee-os/pushreach-ui';
import { isLoggedIn } from '@gitcoffee-os/pushreach-utils/auth';

const componentMap: Record<string, Component> = {
  Dashboard: PushDashboard,
  MessageSend: PushMessageSend,
  MessageRecords: PushMessageRecords,
  MessageDetail: PushMessageDetail,
  Templates: PushTemplateList,
  TemplateCreate: PushTemplateEditor,
  TemplateEdit: PushTemplateEditor,
  RouteRules: PushRouteRuleList,
  Channels: PushChannelList,
  ChannelDetail: PushChannelDetail,
  Analytics: PushAnalytics,
  Settings: PushSettings,
  Login: PushLogin,
  Register: PushRegister,
  ForgotPassword: PushForgotPassword,
  NotFound: PushNotFound
};

const navRoutes = flatNavItems
  .filter((item) => componentMap[item.key])
  .map((item: any) => ({
    path: item.path,
    name: item.key,
    component: componentMap[item.key],
    meta: { title: item.label, subtitle: item.subtitle, titleKey: undefined }
  }));

const extraRoutes = [
  { path: 'messages/records/:id', name: 'MessageDetail', component: PushMessageDetail, meta: { title: '消息详情' } },
  { path: 'templates/new', name: 'TemplateCreate', component: PushTemplateEditor, meta: { title: '新建模板' } },
  { path: 'templates/:id/edit', name: 'TemplateEdit', component: PushTemplateEditor, meta: { title: '编辑模板' } },
  { path: 'channels/:code', name: 'ChannelDetail', component: PushChannelDetail, meta: { title: '渠道配置' } },
  { path: 'settings', name: 'Settings', component: PushSettings, meta: { title: '设置' } }
];

const router = createRouter({
  history: createWebHistory('/push/'),
  routes: [
    {
      path: '/',
      component: PushMainLayout,
      children: [
        ...navRoutes,
        ...extraRoutes,
        { path: ':pathMatch(.*)*', name: 'NotFound', component: PushNotFound }
      ]
    },
    { path: '/login', name: 'Login', component: PushLogin, meta: { public: true } },
    { path: '/register', name: 'Register', component: PushRegister, meta: { public: true } },
    { path: '/forgot-password', name: 'ForgotPassword', component: PushForgotPassword, meta: { public: true } }
  ],
  scrollBehavior: () => ({ top: 0 })
});

router.beforeEach((to, _from, next) => {
  document.title = (to.meta.title as string) ? `${to.meta.title} - PushReach` : 'PushReach 推达';
  if (to.name === 'Login' && isLoggedIn()) return next('/');
  if (to.meta.public) return next();
  if (!isLoggedIn()) return next({ name: 'Login', query: { redirect: to.fullPath } });
  next();
});

export default router;
