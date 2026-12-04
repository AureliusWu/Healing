# 《湿性愈合》制作约定

本仓库是已完成三章（《生长痛》《显影》《雨停以后》）的青春期校园视觉小说。同一份 React 游戏发布为离线 PWA 与 Windows Electron 客户端。用户要求横屏优先、二维国 G 美术、界面尽量不遮挡关键画面，并在每次制作中固化可复用内容。

开始修改前阅读 [制作规范](docs/PRODUCTION.md)、[全屏浮层阅读规范](docs/production/FULLSCREEN-READING.md) 与 [迭代记录](docs/production/ITERATIONS.md)。剧情工作另读 `docs/STORY.md`；发布工作另读 `docs/ARCHITECTURE.md`、`docs/VALIDATION.md` 和版本说明。阅读布局以 `docs/production/FULLSCREEN-READING.md` 的当前规则为准，它覆盖 `docs/PRODUCTION.md` 中早期“场景与阅读区完全分行”的旧描述。

- 每次制作结束前，更新适用的规范或添加一条迭代记录：写清真实问题、采用的办法、可复用文件与实际验证结果。将有效的提示词、脚本、组件和资源约定保存在仓库；不把未经验证的设想写成已完成经验。
- 背景与立绘组成全窗口画面层；剧情 UI 只保留下部半透明阅读/操作层，并将返回、全屏、设置等必要功能键并入其中。透明度可调且持久化。隐藏界面时暂停推进；恢复操作保留当前段落与选择。
- 延续原创人物识别特征、江城校园与薄荷绿/米白校服。采用线稿、平涂色块和简洁阴影。新增美术先按素材规范验收，并记录最终提示词与资源清单。
- 当前人物画法以 v0.1.4 为基准，具体见 `docs/production/CHARACTER-ART.md`。剧情遵循高二青春期校园主线，学生年龄按故事与年级设定；表情是表现数据，不改变路线与存档契约。
- 素材路径使用 `import.meta.env.BASE_URL`；需要离线使用的文件进入 `public/` 或被构建引用，不依赖远程图片或字体。
- 不随意变更 `chapter1-v1` 与存档 schema。编辑剧情顺序或存档结构前明确迁移方案。界面和美术更新保持现有路线与存档兼容。
- 开发和 CI 使用 Node.js 24 与 `npm ci`。按 `README.md` 安装测试浏览器；选择与改动对应的验证步骤，完整工作流见 `.github/workflows/build.yml`。
- 运行与变化相称的检查。常规 Chromium 的浏览器测试在 CI 使用两个工作进程；特殊本地浏览器的限制不应削弱 CI 验证。
- 更新客户端后发布一个新版本，同时更新包版本、锁文件与 `docs/releases/`。保持已公开版本不可覆盖。双端构建、实际 Windows 包启动和线上 PWA 复验完成后再记录发布成功。
- 截图应呈现实际阅读和角色，等待临时提示消失。保存最终预览、验证记录和制作经验；交付包含可玩的网址与对应下载。

跨项目复用另读 [三项目制作契约](docs/production/SHARED-VN.md)。本仓库原有引擎、剧情、存档和发行约束继续生效；共用结构检查不能替代原生状态路线与平台验收。

剧情、美术精修另读 [协作方法](docs/production/CREATIVE-PLAYBOOK.md)。保留原段落、路线与录音句，检查点与实际平台证据分别留档。

项目类型和完成标准另读 [本作验收](docs/production/PROJECT-ACCEPTANCE.md)，以用户 2026-10-25 四作要求为准。按各作实际玩法验收，不强制统一 Galgame 模板；资源必须实际触发并验证效果，才能标记完成。

跨仓制作工作流另读 [VN 工作流 R1](docs/production/VN-WORKFLOW-R1.md) 与 `.vn/workflow.json`。复用方法按本作语义适配；清单检查 PASS 不授予运行、内容或发布 PASS。
