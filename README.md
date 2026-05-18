<p align="center">
   <img alt="logo" src="https://cdn.exmay.com/exmay/exmay-app/static/images/pushreach-logo.svg" width="150" height="150" style="border">
</p>
<div align="center">
  <br />
  <h1 align="center" style="margin: 30px 0 30px; font-weight: bold;">🔔 PushReach 推达 全渠道消息推送平台 v1.0.0</h1>
  <h3>一次接入，全渠道触达！推送必达，推达搞定！</h3>
  <p>📱 全渠道推送 • 🤖 智能路由 • 📝 模板管理 • 📊 数据看板 • 🔌 可视化编排 • 🌍 多租户管理</p>
</div>

<p align="center">
    <a href="https://github.com/gitcoffee-os/pushreach/blob/main/LICENSE" style="display:inline-block;">
      <img src="https://img.shields.io/github/license/gitcoffee-os/pushreach.png?labelColor=ffeb3b&color=d81e06">
   </a>&nbsp;&nbsp;
   <a href="https://deepwiki.com/gitcoffee-os/pushreach" style="display:inline-block;">
      <img alt="Ask DeepWiki" src="https://deepwiki.com/badge.svg">
    </a>
</p>
<p align="center">
	正在持续迭代中...
</p>

## 项目简介 🖥️ 💻 📱

🔔 **PushReach 推达** 是一款企业级全渠道消息推送平台，致力于帮助企业和开发者实现**一次接入、全渠道触达**的消息推送能力。统一封装短信、邮件、App Push、微信公众号、微信小程序订阅消息、钉钉、飞书、企业微信、Webhook 等主流消息渠道，通过智能路由、模板管理、可视化编排等核心能力，让消息推送变得简单、高效、可靠。

## 🖼️ 界面展示
![pushreach-homepage](https://pushreach.exmay.com/docs/images/pushreach_homepage.png)
<br />
![pushreach-homepage-dark](https://pushreach.exmay.com/docs/images/pushreach_homepage_dark.png)
<br />

### 🏗️ 设计理念：统一抽象 + 渠道可插拔

PushReach 采用「统一消息模型 + 渠道适配器」的架构设计，所有消息渠道通过统一的消息抽象层接入，渠道适配器可插拔扩展：

| 维度 | 统一消息模型（核心能力） | 渠道适配器（可插拔） |
|------|---------|-----------------|
| 消息发送 | 统一消息体、模板变量、发送策略 | 各渠道协议适配、格式转换、限流控制 |
| 消息路由 | 智能路由、降级策略、优先级调度 | 渠道健康检测、成本优化、到达率保障 |
| 消息追踪 | 全链路追踪、状态回调、数据看板 | 渠道回执解析、失败重试、到达率统计 |
| 消息管理 | 模板管理、变量管理、审批流程 | 渠道模板同步、变量映射、合规校验 |

> 💡 **设计哲学**：消息模型统一抽象而非各渠道独立对接，保证一致性与可维护性；渠道适配器可插拔设计——可随时增减渠道、可替换服务商、可扩展能力，接入新渠道零改动核心逻辑。

### 🚀 核心亮点

- **📱 全渠道覆盖**：短信、邮件、App Push、微信、钉钉、飞书、企业微信、Webhook 等 10+ 消息渠道统一接入
- **🤖 智能路由引擎**：基于成本、到达率、用户偏好等多维度智能路由，自动选择最优推送渠道
- **📊 数据驱动**：全链路消息追踪、实时数据看板、渠道效果对比，用数据优化推送策略
- **🔧 可视化编排**：拖拽式消息流程编排，条件分支、A/B 测试、延迟发送，无需编码即可构建复杂推送流程
- **🏢 多租户管理**：支持 SaaS 多租户模式，租户间数据隔离、配置独立、额度管控
- **🔌 开放生态**：丰富的渠道适配器与插件市场，按需安装扩展推送能力

## 产品优势 💪

| 特性 | PushReach 推达 | 传统方案 |
|------|----------|---------|
| **渠道覆盖** | 10+ 渠道统一接入，一次对接全渠道触达 | 各渠道独立对接，维护成本高 |
| **智能路由** | 多维度智能路由 + 降级策略，保障送达 | 固定渠道发送，失败即丢失 |
| **可视化编排** | 拖拽式流程编排，无需编码 | 硬编码推送逻辑，修改需发版 |
| **数据驱动** | 全链路追踪 + 数据看板，持续优化 | 发送后无追踪，效果无法评估 |
| **多租户** | 原生多租户支持，数据隔离配置独立 | 单租户架构，扩展困难 |
| **开放生态** | 渠道适配器 + 插件市场，按需扩展 | 封闭系统，新渠道接入周期长 |

## 开源计划 📦

- 🔌 **渠道适配器 SDK**：即将开源，支持自定义渠道适配器开发
- 🎨 **可视化编排引擎**：即将开源，拖拽式消息流程编排核心能力
- 📊 **数据看板组件**：开源数据可视化组件，快速构建推送数据分析
- 🧩 **插件市场**：即将开放，丰富的渠道插件与扩展能力

---

## 💻 代码托管
- GitHub：[https://github.com/gitcoffee-os/pushreach](https://github.com/gitcoffee-os/pushreach)
- Gitee：[https://gitee.com/gitcoffee-os/pushreach](https://gitee.com/gitcoffee-os/pushreach)

## 🙌 贡献指南

PushReach 只有通过开源协作才能蓬勃发展。秉持这一精神，我们欢迎来自社区的各种贡献。如果您有意参与其中，请查阅我们的 [贡献者指南](https://pushreach.exmay.com/docs/contributing) 。

## ⚖️ License

本项目遵循 [GitCoffee Open Source License](https://github.com/gitcoffee-os/pushreach/blob/main/LICENSE) 开源协议，该许可证本质上是 [Apache License 2.0](http://www.apache.org/licenses/LICENSE-2.0)，但有一些额外的限制。

## 🤝 商务合作

- [合作咨询](https://pushreach.exmay.com/docs/partner)

## 👥 加入社区
PushReach 全渠道消息推送平台 交流群：

<img src="https://cdn.exmay.com/exmay/upload/app/qrcode/gitcoffee/gitcoffee-wechat-qrcode.png" width="230px" title="PushReach 全渠道消息推送平台 微信群" />

(扫码添加微信，备注：PushReach，邀您加入群聊)

- [用户社群](https://pushreach.exmay.com/docs/usergroup)

## 🌍 开源生态

[开源生态](https://pushreach.exmay.com/docs/opensource)

---

<div align="center">

**🔔 PushReach 推达** - 全渠道消息推送平台

一次接入，全渠道触达！推送必达，推达搞定！ 🚀

[🏠 官网](https://pushreach.exmay.com) | [📖 文档](https://pushreach.exmay.com/docs) | [💬 社区](https://pushreach.exmay.com/docs/usergroup) | [🐛 反馈](https://github.com/gitcoffee-os/pushreach/issues)

</div>
