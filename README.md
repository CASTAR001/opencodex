# 中英文字体

OpenCode Desktop 的独立 GUI 插件。使用公开 GUI 设置接口，当前版本为 `0.2.1`。

## 使用

打开 **设置 → 中英文字体**。初始沿用 OpenCode 当前字体。修改后可在设置页预览。

| 范围 | 可选字体 | 字形选择 |
| --- | --- | --- |
| 界面与消息正文 | 中文、中文后备、西文、正文数字 | 正文数字单独覆盖 0–9，采用字体提供的齐线与等宽数字特性。该项留空时数字随西文。 |
| 代码 | 中文、中文后备、西文与数字 | 行内代码与围栏的数字使用代码西文字体。 |
| 公式 | 数学字体 | 推荐带 OpenType MATH 表的字体。宿主同时提供 MathML 时，使用它排版分式、根号、上下标和可伸缩符号。 |

正文和代码可分别指定中文后备。选定中文字体缺字时，浏览器会逐字尝试后备字体，再使用系统回退。半角标点随西文，全角中文标点随中文。齐线、等宽特性需要所选数字字体支持。

下拉菜单提供在当前设备上探测到的常用字体。选择「其他本机字体…」可以输入已安装字体的家族名或 PostScript 名，按 Enter 或移出输入框保存。找不到字体时会显示提示，Emoji 沿用系统回退。

字体选择由本插件的全局存储保存。每项都可以恢复默认，也可以点「恢复默认」清除本插件的字体选择。终端使用 OpenCode「外观」中的终端字体。更换主题后字体选择仍然有效。

## 安装与回退

在组件根目录运行：

```sh
npm ci
npm run build
npm test
npm pack
```

将发行包内 `package/` 的文件放在 `~/.config/opencode/plugins/bilingual-fonts/`，完全退出并重新打开 Desktop。在「设置 → 扩展」中停用插件可恢复原生字体显示。

## 实现与验证

插件通过公开的 `SettingsPage`、`Style` 和 `Store.global` 工作。CSS 的 `local()` 和 `unicode-range` 将选定的字符范围分配给本机字体，并优先使用可用的粗体和斜体。Desktop 2.3.2 的渲染窗口权限限制了本地字体枚举，因此选择器采用常用字体与手动输入的名称。

出厂渲染器测试核对正文和代码实际绘制的字形、粗斜体、等宽数字、缺字回退、主题切换、重载和停用恢复。升级宿主后应复核语义字体变量和设置接口。[GUI 注册表](https://github.com/anomalyco/opencode/blob/c0ad18b402eb2827fc1ee71c171b1177b3fc02d1/packages/plugin/src/gui/registries.ts) · [原生字体变量](https://github.com/anomalyco/opencode/blob/c0ad18b402eb2827fc1ee71c171b1177b3fc02d1/packages/app/src/settings/model.tsx#L360)
