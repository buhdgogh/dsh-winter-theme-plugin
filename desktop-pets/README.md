# 冬日桌宠 · DSH Desktop for Windows

Windows 版 DSH Next 和 DSH Desktop v2.0.x 的桌宠随冰雪主题一起安装。打开「设置 → 常规 → 冬日工作台 → Windows 桌宠」，从噜噜、乌萨其、OIIAI 转圈猫和奶蛙中选一个，点「开启桌宠」。默认选中噜噜，开关默认关闭。开启后也能切换角色，桌面一次显示一只。开关和角色选择保存在当前 DSH 配置中。

| 操作 | 效果 |
| --- | --- |
| 点击宠物 | 播放角色对应的原版动画和互动音效 |
| 按住左键拖动 | 把宠物放在桌面的其他位置 |
| 右键点宠物 → 冬季装饰 | 戴上或取下红白针织帽，选择莓红或冰蓝围巾 |
| 右键点宠物 | 触发动作或让它暂时隐藏 |
| 在冬日工作台点「唤回桌宠」 | 唤回隐藏的桌宠并打招呼 |

桌宠开启后默认出现在主屏幕右下方，保持静止，点击时播放角色动作和音效。可以在冬日工作台的「Windows 桌宠」卡片中开启自动散步和静音，设置会保存在当前 DSH 配置中。最小化 DSH 时桌宠仍会显示，关闭桌宠、停用主题或退出 DSH 时桌宠会一起退出。

每只桌宠的帽子和围巾可以独立选择，装扮会在本机按角色保存。选项在桌宠自己的右键菜单里。帽子和围巾会跟随角色走路、转身和互动，围巾尾端随步伐摆动。

在冬日工作台的「Windows 桌宠」卡片中点击「导入点击音效」，可一次选择多个 WAV 或 MP3 文件。导入的音效保存在本机，所有角色共用。每次点击播放下一段，播到最后一段后从头循环。开启静音会停止当前播放，「恢复默认音效」会移除导入的副本。

## Petdex 动画桌宠

第一次显示所选角色时，冰雪主题会从 Petdex 下载该角色缺少的帧图并缓存在本机。已经用 Petdex 安装过的素材会从 `.petdex/pets` 或 `.codex/pets` 读取。下载失败时，可以在冬日工作台点「重试加载桌宠」。

| 宠物 | 点击时的动作 | Petdex 原条目 |
| --- | --- | --- |
| 噜噜 | 挥手 | [lulu-capybara-2 · gitcjp](https://petdex.dev/pets/lulu-capybara-2) |
| 乌萨其 | 跳跃 | [usagi · koktlzz](https://petdex.dev/pets/usagi) |
| OIIAI 转圈猫 | 转圈 | [oiiai · carlhavingfun](https://petdex.dev/pets/oiiai) |
| 奶蛙 | 蹦跳并捧腹 | [nailong-7 · John H.](https://petdex.dev/pets/nailong-7) |

宠物使用原帧图播放待机、左右移动和互动动作。Petdex 图稿保存在本机素材缓存中。系统需要能够解码 WebP，也可以读取同目录下的 `spritesheet.png`。

## 从源码构建

在 64 位 Windows 上，使用系统自带的 Windows PowerShell 和 .NET Framework 4.x。在项目根目录运行：

```powershell
powershell -NoProfile -File .\desktop-pets\build.ps1
```

程序生成在 `desktop-pets/bin/WinterDesktopPets.exe`，`npm pack` 会将它打进插件安装包。
