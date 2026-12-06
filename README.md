# 绳标争先

双方同时选蹬拽、沉桩或换握。根据耐力、握持和惯性推进共享绳标，查看拉线取胜或时限裁决。

## Linux 启动

需要 Node.js 20 或更新版本。前端为原生 HTML、CSS、JavaScript，后端使用 Node 标准库。无需拉取 npm 依赖。

```sh
npm run build
npm run check
npm start
```

在浏览器打开 `http://127.0.0.1:4124`。页面预载内置示例，可编辑 JSON 后应用，也可保存当前有效输入或导出产物。`HOST` 和 `PORT` 可覆盖监听地址。

用 `GET /api/rope-claim/demo` 取得有版本号的完整示例。`POST /api/rope-claim/run` 读取同格式 JSON，交付结果和过程证据。HTTP 结果里的像素或音频字节以数组表达。请求体和本地导入上限为 4 MB。

`npm run check` 按生产运算入口执行有界算例。自动化测试套件暂缓。业务细节见 `PROJECT_SPEC.md`。
