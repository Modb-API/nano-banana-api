# Nano Banana API · 构图实验室

[English](README.en.md)

为三种 Nano Banana 路由生成商品图提示词、单图请求和对照实验，导出可在本地执行的 cURL。

[打开工具](https://modb-api.github.io/nano-banana-api/) · [模型选型手册](https://github.com/Modb-API/ai-model-guide) · [ModbAPI 模型与价格](https://modbapi.com/zh/?utm_source=github&utm_medium=referral&utm_campaign=nano-banana-api&utm_content=readme)

下载仓库后直接打开 `index.html` 即可离线使用。全部计算在浏览器本地完成，支持复制或下载结果。无需安装依赖，页面不收集密钥。

### 1. 先确认模型名

用 GET /v1/models 核对 nano-banana-2、nano-banana-2.1 或 nano-banana-pro。这里使用兼容接口 POST /v1/images/generations。

### 2. 固定商品，改变光线

先用单个方案检查标签和瓶口。打开对照模式会输出三条独立命令，依次比较高光、阴影和主体边缘。随机生成也会造成差异，不能把单次结果视作性能排名。

### 3. 保存结果

响应中查看 data[0].url 或 data[0].b64_json。需要更换已有图片的局部时请核对编辑接口，不要把图片网址拼进文生图提示词。

本页仅生成示例。执行前在自己的终端设置 MODB_API_KEY。每次执行生成命令都可能产生费用。

## 资料与适用范围

[Banana 接入文档](https://help.modbapi.com/image/banana/)

模型与协议按 2026-12-13 的公开目录整理，实际权限以当前分组为准。反馈问题时请附上输入条件和预期结果，移除个人数据与密钥。

## 商品图对照时先固定什么？

固定商品、视角和背景，只改光线。逐张检查商标、阴影和瓶身轮廓。

[Nano Banana 2 和 Pro：商品图怎样比光线？](https://modb-api.github.io/ai-model-guide/guide-banana-light.html) · [nano-banana-2](https://modb-api.github.io/ai-model-guide/nano-banana-2.html) · [nano-banana-pro](https://modb-api.github.io/ai-model-guide/nano-banana-pro.html) · [Grok Imagine · 图片与视频 API](https://modb-api.github.io/grok-imagine-api/) · [提示词批量生成器 · Prompt Matrix](https://modb-api.github.io/prompt-matrix/)
