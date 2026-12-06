# 绳标争先产品规格

双方同时选蹬拽、沉桩或换握。根据耐力、握持和惯性推进共享绳标，查看拉线取胜或时限裁决。

## 业务规则

轮次同时读旧的体力和握持，先按地面上限分解拉力和滑脱，再写入两队新状态。速度 = 旧速度 × 惯性 + 右拉力 − 左拉力。负绳位朝左，先判越线，再判到时。录像须在终局停止。

## 职责与流程

浏览器与 Node HTTP 服务共享 `domain/run.js`，校验、领域计算、产物整理由各自模块负责。浏览器的计算在线程中执行，读取失败时保留上一次有效结果。示例与导入走同一入口。

- 空局与中心绳标。参见 `node tools/check.js empty`。
- 同招平衡。参见 `node tools/check.js symmetry`。
- 抓地不足时滑脱。参见 `node tools/check.js slip`。
- 换握恢复体力。参见 `node tools/check.js recovery`。
- 先越线判胜。参见 `node tools/check.js line`。
- 到时按绳标判胜。参见 `node tools/check.js time`。
- 中线终局平分。参见 `node tools/check.js draw`。
- 拒绝终局之后的动作。参见 `node tools/check.js finished`。
- 拒绝未定义的出招。参见 `node tools/check.js invalid`。
- 回放可决定重算。参见 `node tools/check.js roundtrip`。

自动化测试套件暂缓，随仓提供有界的生产流程检查命令。
