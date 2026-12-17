# DSH 冰雪主题

DeepSeek Harness 的冰雪主题。浅色采用雪原晨光配色，深色在墨蓝背景中加入冰蓝极光。对话区底部有雪松、覆雪山脊和雪坡，宽窗口下还能看到围着红围巾的小雪人。聊天输入框披着青绿色针织围巾，展开侧栏时「新建会话」按钮带有红白针织绒球帽。消息气泡有一层薄霜，雪花设置也加了红白斜纹饰边。

## 安装

当前插件包面向 DSH `0.2.1-rc.2`。在仓库目录运行：

```sh
npm pack
dsh plugin --profile web add ./dsh-winter-theme-plugin-0.4.0.tgz
```

桌面版可在「插件」页安装生成的本地 `.tgz`，或者在 DSH 命令可用时，将安装命令里的 `web` 改成 `desktop`。安装包无需额外的构建步骤。

## 使用

启用插件后，打开「设置 → 通用 → 外观」，选择浅色、深色或跟随系统。冰雪配色会随当前外观切换。在「插件」页停用冰雪主题即可恢复宿主配色。主题没有出现时，刷新 Web 界面或重启 DSH。

在「设置 → 通用 → 雪花效果」选择装饰模式。**静态雪花**是默认模式，角落显示固定的冰晶和霜点。**动态飘雪**会铺开全屏雪幕，远处密雪、中景冰晶和近景大雪花随阵风斜掠。选择会保存在当前客户端，切换立即生效。窗口隐藏时雪幕暂停。系统启用「减少动态效果」时，界面只显示静态装饰。

## 卸载

```sh
dsh plugin --profile web remove dsh-winter-theme-plugin
```

桌面版可在「插件」页卸载，也可将命令里的 `web` 改成 `desktop`。

配色位于 [client.js](./client.js)。修改后重新打包即可用本地安装包验证。插件通过 [DSH 客户端模块](https://deepseek-harness.github.io/deepseek-harness/en/reference/subsystems/client-modules) 加载，并通过宿主主题服务应用配色。
