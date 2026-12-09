(function () {
  "use strict";

  var STORAGE_KEY = "offer_catcher_local_v2";
  var SESSION_AI_KEY = "offer_catcher_ai_key";
  var SCHEMA_VERSION = 2;

  var STATUSES = [
    { id: "applied", label: "已投递", color: "#b5b5b1" },
    { id: "written", label: "笔试", color: "#9c9c98" },
    { id: "interview", label: "面试", color: "#8c8c88" },
    { id: "offer", label: "Offer", color: "#1b6e66" },
    { id: "rejected", label: "拒绝 / 归档", color: "#d4d4d0" },
  ];

  var OFFER_CRITERIA = [
    {
      id: "growth",
      label: "成长空间",
      description: "岗位内容、学习曲线、带教和转岗机会",
    },
    {
      id: "compensation",
      label: "薪资与福利",
      description: "固定薪资、奖金、补贴、公积金和签约条件",
    },
    {
      id: "stability",
      label: "稳定性",
      description: "业务前景、培养机制、试用期和培养承诺",
    },
    {
      id: "location",
      label: "城市与生活",
      description: "通勤、租房、落户、家庭支持和长期生活成本",
    },
    {
      id: "balance",
      label: "工作节奏",
      description: "加班、出差、排班和你可长期承受的工作方式",
    },
  ];

  var DEFAULT_OFFER_WEIGHTS = {
    growth: 4,
    compensation: 4,
    stability: 3,
    location: 3,
    balance: 2,
  };

  var PREP_CHECKLIST = [
    {
      id: "resume",
      label: "简历定稿",
      description: "至少保留一个目标岗位版本，并检查项目结果",
    },
    {
      id: "transcript",
      label: "成绩单",
      description: "准备盖章原件、扫描件和 PDF 版本",
    },
    {
      id: "certificates",
      label: "证书与获奖",
      description: "整理四六级、计算机、竞赛和奖学金证明",
    },
    {
      id: "photo",
      label: "证件照",
      description: "准备一寸、两寸电子版和少量纸质版",
    },
    {
      id: "portfolio",
      label: "作品 / 项目材料",
      description: "整理项目链接、代码仓库或设计文件",
    },
    {
      id: "recommendation",
      label: "就业推荐表",
      description: "确认学校填写、盖章和领取时间",
    },
    {
      id: "agreement",
      label: "三方协议",
      description: "了解签约流程、违约条款和盖章要求",
    },
    {
      id: "documents",
      label: "证件材料",
      description: "检查身份证、学生证扫描件和有效期",
    },
  ];

  function createId(prefix) {
    var random = "";
    if (window.crypto && window.crypto.getRandomValues) {
      var values = new Uint32Array(2);
      window.crypto.getRandomValues(values);
      random = values[0].toString(36) + values[1].toString(36);
    } else {
      random = Math.random().toString(36).slice(2);
    }
    return prefix + "_" + Date.now().toString(36) + "_" + random;
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function defaultState() {
    return {
      schemaVersion: SCHEMA_VERSION,
      profile: {
        name: "",
        degree: "",
        school: "",
        major: "",
        graduation: "",
        targetRoles: "",
        targetCities: "",
        weeklyGoal: 5,
        availableHours: 8,
      },
      settings: {
        theme: "light",
        reminderDays: 3,
        offerWeights: {
          growth: 4,
          compensation: 4,
          stability: 3,
          location: 3,
          balance: 2,
        },
        ai: {
          enabled: false,
          baseUrl: "https://api.openai.com/v1",
          model: "",
          rememberKey: false,
          proxyKey: false,
        },
        revision: 0,
        lastBackupAt: "",
        lastBackupRevision: 0,
      },
      resumes: [],
      applications: [],
      interviews: [],
      checklist: PREP_CHECKLIST.map(function (item) {
        return {
          id: item.id,
          label: item.label,
          description: item.description,
          done: false,
          custom: false,
          updatedAt: new Date().toISOString(),
        };
      }),
      aiOutputs: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  function stringValue(value, fallback) {
    return typeof value === "string" ? value : fallback || "";
  }

  function numberValue(value, fallback) {
    var parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : fallback;
  }

  function scoreValue(value, fallback) {
    return Math.min(5, Math.max(1, numberValue(value, fallback)));
  }

  function normalizeOfferWeights(weights) {
    var source = weights && typeof weights === "object" ? weights : {};
    return OFFER_CRITERIA.reduce(function (result, criterion) {
      result[criterion.id] = scoreValue(
        source[criterion.id],
        DEFAULT_OFFER_WEIGHTS[criterion.id]
      );
      return result;
    }, {});
  }

  function normalizeOfferDecision(decision) {
    var source = decision && typeof decision === "object" ? decision : {};
    var scores =
      source.scores && typeof source.scores === "object" ? source.scores : {};
    return {
      scores: OFFER_CRITERIA.reduce(function (result, criterion) {
        result[criterion.id] = scoreValue(scores[criterion.id], 3);
        return result;
      }, {}),
      deadline: stringValue(source.deadline),
      packageNote: stringValue(source.packageNote),
      pros: stringValue(source.pros),
      concerns: stringValue(source.concerns),
    };
  }

  function normalizeChecklist(items) {
    var source = Array.isArray(items) ? items : [];
    var sourceById = source.reduce(function (result, item) {
      if (item && item.id) result[item.id] = item;
      return result;
    }, {});
    var normalized = PREP_CHECKLIST.map(function (item) {
      var existing = sourceById[item.id] || {};
      return {
        id: item.id,
        label: item.label,
        description: item.description,
        done: Boolean(existing.done),
        custom: false,
        updatedAt: stringValue(
          existing.updatedAt,
          new Date().toISOString()
        ),
      };
    });
    source.forEach(function (item) {
      if (
        !item ||
        !item.id ||
        PREP_CHECKLIST.some(function (preset) {
          return preset.id === item.id;
        })
      ) {
        return;
      }
      normalized.push({
        id: stringValue(item.id, createId("checklist")),
        label: stringValue(item.label, "自定义材料"),
        description: stringValue(item.description),
        done: Boolean(item.done),
        custom: true,
        updatedAt: stringValue(item.updatedAt, new Date().toISOString()),
      });
    });
    return normalized;
  }

  function normalizeHistory(history) {
    if (!Array.isArray(history)) return [];
    return history
      .filter(function (entry) {
        return entry && typeof entry === "object";
      })
      .map(function (entry) {
        return {
          id: stringValue(entry.id, createId("history")),
          status: stringValue(entry.status, "applied"),
          at: stringValue(entry.at, new Date().toISOString()),
        };
      });
  }

  function normalizeResume(resume) {
    var now = new Date().toISOString();
    return {
      id: stringValue(resume.id, createId("resume")),
      title: stringValue(resume.title, "未命名简历"),
      targetRole: stringValue(resume.targetRole),
      version: stringValue(resume.version, "v1"),
      summary: stringValue(resume.summary),
      content: stringValue(resume.content),
      tags: Array.isArray(resume.tags)
        ? resume.tags.filter(function (tag) {
            return typeof tag === "string" && tag.trim();
          })
        : [],
      isDefault: Boolean(resume.isDefault),
      createdAt: stringValue(resume.createdAt, now),
      updatedAt: stringValue(resume.updatedAt, now),
    };
  }

  function normalizeApplication(application) {
    var now = new Date().toISOString();
    var status = STATUSES.some(function (item) {
      return item.id === application.status;
    })
      ? application.status
      : "applied";

    return {
      id: stringValue(application.id, createId("application")),
      company: stringValue(application.company, "未命名公司"),
      position: stringValue(application.position, "未命名岗位"),
      status: status,
      city: stringValue(application.city),
      salary: stringValue(application.salary),
      source: stringValue(application.source),
      resumeId: stringValue(application.resumeId),
      appliedAt: stringValue(application.appliedAt),
      priority: ["high", "medium", "low"].includes(application.priority)
        ? application.priority
        : "medium",
      decision: normalizeOfferDecision(application.decision),
      nextAction: stringValue(application.nextAction),
      nextActionAt: stringValue(application.nextActionAt),
      contact: stringValue(application.contact),
      notes: stringValue(application.notes),
      createdAt: stringValue(application.createdAt, now),
      updatedAt: stringValue(application.updatedAt, now),
      history: normalizeHistory(application.history).length
        ? normalizeHistory(application.history)
        : [{ id: createId("history"), status: status, at: now }],
    };
  }

  function normalizeInterview(interview) {
    var now = new Date().toISOString();
    return {
      id: stringValue(interview.id, createId("interview")),
      applicationId: stringValue(interview.applicationId),
      company: stringValue(interview.company, "待补充公司"),
      position: stringValue(interview.position, "待补充岗位"),
      date: stringValue(interview.date),
      time: stringValue(interview.time),
      type: stringValue(interview.type, "业务面"),
      round: stringValue(interview.round),
      location: stringValue(interview.location),
      prepQuestions: stringValue(interview.prepQuestions),
      reflection: stringValue(interview.reflection),
      confidence: Math.min(5, Math.max(1, numberValue(interview.confidence, 3))),
      createdAt: stringValue(interview.createdAt, now),
      updatedAt: stringValue(interview.updatedAt, now),
    };
  }

  function normalizeAiOutput(output) {
    return {
      id: stringValue(output.id, createId("ai")),
      type: stringValue(output.type, "general"),
      title: stringValue(output.title, "AI 助手结果"),
      content: stringValue(output.content),
      createdAt: stringValue(output.createdAt, new Date().toISOString()),
    };
  }

  function normalizeState(input) {
    var base = defaultState();
    var data = input && typeof input === "object" ? input : {};
    var profile = data.profile && typeof data.profile === "object" ? data.profile : {};
    var settings = data.settings && typeof data.settings === "object" ? data.settings : {};
    var ai = settings.ai && typeof settings.ai === "object" ? settings.ai : {};

    return {
      schemaVersion: SCHEMA_VERSION,
      profile: {
        name: stringValue(profile.name),
        degree: stringValue(profile.degree),
        school: stringValue(profile.school),
        major: stringValue(profile.major),
        graduation: stringValue(profile.graduation),
        targetRoles: stringValue(profile.targetRoles),
        targetCities: stringValue(profile.targetCities),
        weeklyGoal: Math.max(1, numberValue(profile.weeklyGoal, 5)),
        availableHours: Math.max(1, numberValue(profile.availableHours, 8)),
      },
      settings: {
        theme: settings.theme === "dark" ? "dark" : "light",
        reminderDays: Math.max(1, numberValue(settings.reminderDays, 3)),
        offerWeights: normalizeOfferWeights(settings.offerWeights),
        ai: {
          enabled: Boolean(ai.enabled),
          baseUrl: stringValue(ai.baseUrl, base.settings.ai.baseUrl),
          model: stringValue(ai.model),
          rememberKey: Boolean(ai.rememberKey),
          proxyKey: Boolean(ai.proxyKey),
        },
        revision: Math.max(0, numberValue(settings.revision, 0)),
        lastBackupAt: stringValue(settings.lastBackupAt),
        lastBackupRevision: Math.max(0, numberValue(settings.lastBackupRevision, 0)),
      },
      resumes: Array.isArray(data.resumes) ? data.resumes.map(normalizeResume) : [],
      applications: Array.isArray(data.applications)
        ? data.applications.map(normalizeApplication)
        : [],
      interviews: Array.isArray(data.interviews)
        ? data.interviews.map(normalizeInterview)
        : [],
      checklist: normalizeChecklist(data.checklist),
      aiOutputs: Array.isArray(data.aiOutputs) ? data.aiOutputs.map(normalizeAiOutput) : [],
      createdAt: stringValue(data.createdAt, base.createdAt),
      updatedAt: stringValue(data.updatedAt, new Date().toISOString()),
    };
  }

  function load() {
    var raw = null;
    try {
      raw = window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
      console.warn("无法读取 localStorage", error);
    }
    if (!raw) return defaultState();
    try {
      return normalizeState(JSON.parse(raw));
    } catch (error) {
      console.warn("本地数据格式异常，已使用空数据启动", error);
      return defaultState();
    }
  }

  function save(state) {
    var normalized = normalizeState(state);
    normalized.settings.revision = Math.max(0, numberValue(state.settings.revision, 0)) + 1;
    normalized.updatedAt = new Date().toISOString();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    return normalized;
  }

  function reset() {
    window.localStorage.removeItem(STORAGE_KEY);
    window.sessionStorage.removeItem(SESSION_AI_KEY);
    return defaultState();
  }

  function formatIsoDate(date) {
    var year = date.getFullYear();
    var month = String(date.getMonth() + 1).padStart(2, "0");
    var day = String(date.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }

  function daysFromNow(days) {
    var date = new Date();
    date.setHours(12, 0, 0, 0);
    date.setDate(date.getDate() + days);
    return formatIsoDate(date);
  }

  function buildDemoState() {
    var now = new Date().toISOString();
    var resumeAlgorithm = {
      id: createId("resume"),
      title: "遥感算法 · 校招版",
      targetRole: "遥感算法工程师",
      version: "v3",
      summary: "突出影像处理、深度学习、遥感项目与算法指标。",
      tags: ["遥感", "Python", "PyTorch", "GDAL", "深度学习"],
      isDefault: true,
      content:
        "教育背景\n武汉大学｜遥感科学与技术｜本科｜2027 届\n核心课程：遥感原理与应用、数字图像处理、摄影测量、地理信息系统、空间数据分析\n\n实习经历\n某地理信息公司｜遥感算法实习生｜2026.07—2026.09\n- 参与 Sentinel-2 与高分影像的地物分类流程搭建，负责样本筛选、云掩膜和裁剪切片。\n- 使用 Python、GDAL 和 PyTorch 复现 U-Net 基线，整理 1.6 万个影像 patch 训练集。\n- 根据验证集结果调整数据增强策略，将 mIoU 从 68.4% 提升到 72.1%，并记录实验口径。\n\n项目经历\n城市不透水面提取｜课程项目负责人｜2026.03—2026.06\n- 构建 3 个时期、共 42 景遥感影像的数据清单，统一坐标、裁剪边界和波段命名。\n- 设计多光谱指数与监督分类对比实验，输出精度矩阵和分类专题图。\n- 在课程答辩中说明样本选择偏差和云污染对结果的影响。\n\n技能\nPython、PyTorch、GDAL、NumPy、OpenCV、QGIS、遥感影像处理、深度学习基础",
      createdAt: now,
      updatedAt: now,
    };
    var resumeData = {
      id: createId("resume"),
      title: "GIS 开发 · 校招版",
      targetRole: "GIS 开发工程师",
      version: "v2",
      summary: "强调 WebGIS、空间数据库、地图服务与可视化项目。",
      tags: ["GIS", "WebGIS", "PostGIS", "Python", "可视化"],
      isDefault: false,
      content:
        "教育背景\n武汉大学｜遥感科学与技术｜本科｜2027 届\n\n项目经历\n校园空间数据展示平台｜课程项目负责人｜2026.04—2026.06\n- 使用 Leaflet、PostGIS 和 Python Flask 搭建校园设施查询原型，接入 18 类空间要素。\n- 设计图层开关、属性面板和缓冲区查询，支持按教学楼、食堂和实验楼筛选。\n- 编写 GeoJSON 数据转换脚本，统一 1,200 余条要素的坐标系统和字段命名。\n\n校园经历\n遥感学院学生科技协会｜技术部成员｜2025.09—2026.06\n- 负责 3 场科技活动的报名统计和现场设备调试。\n- 协助整理活动照片和素材库，编写操作说明供新成员复用。\n\n技能\nGIS 基础、Leaflet、QGIS、PostGIS、Python、GeoServer、空间分析",
      createdAt: now,
      updatedAt: now,
    };
    var resumeGeneral = {
      id: createId("resume"),
      title: "自然资源信息化 · 通用版",
      targetRole: "自然资源 / 测绘地理信息岗",
      version: "v1",
      summary: "突出数据整理、成果文档、内外业协作和岗位稳定性。",
      tags: ["自然资源", "测绘", "成果整理", "沟通"],
      isDefault: false,
      content:
        "教育背景\n武汉大学｜遥感科学与技术｜本科｜2027 届\n\n项目经历\n流域土地利用变化分析｜课程项目成员｜2026.03—2026.06\n- 参与两期土地利用数据的配准、解译和面积统计，负责成果表和图件整理。\n- 使用 QGIS 完成专题图制作，统一符号、比例尺、图例和坐标系统。\n- 协助小组核对 320 个图斑属性，修正 47 处字段错误。\n\n校园经历\n学院青年志愿者协会｜活动组成员｜2025.09—2026.06\n- 参与 4 场校内外活动的签到、物资和现场协调。\n- 汇总活动反馈并整理成简报，帮助下一场活动优化流程。\n\n技能\nArcGIS、QGIS、遥感解译、空间统计、Office 成果文档、团队协作",
      createdAt: now,
      updatedAt: now,
    };

    return normalizeState({
      schemaVersion: SCHEMA_VERSION,
      profile: {
        name: "陈星遥",
        degree: "本科",
        school: "武汉大学",
        major: "遥感科学与技术",
        graduation: "2027 届",
        targetRoles: "遥感算法、GIS 开发、自然资源信息化",
        targetCities: "武汉、北京、深圳",
        weeklyGoal: 6,
        availableHours: 12,
      },
      settings: {
        theme: "light",
        reminderDays: 3,
        ai: {
          enabled: false,
          baseUrl: "https://api.openai.com/v1",
          model: "",
          rememberKey: false,
          proxyKey: false,
        },
      },
      resumes: [resumeAlgorithm, resumeData, resumeGeneral],
      applications: [
        {
          id: createId("application"),
          company: "长江空间信息",
          position: "遥感算法工程师（校招）",
          status: "interview",
          city: "武汉",
          salary: "12K—18K",
          source: "校招官网",
          resumeId: resumeAlgorithm.id,
          appliedAt: daysFromNow(-9),
          priority: "high",
          nextAction: "准备项目追问与数据库基础题",
          nextActionAt: daysFromNow(1),
          contact: "校招邮箱",
          notes: "一面偏基础，重点准备影像预处理、样本划分、精度指标和项目职责边界。",
        },
        {
          id: createId("application"),
          company: "珞珈地信科技",
          position: "GIS 开发培训生",
          status: "written",
          city: "武汉",
          salary: "10K—15K",
          source: "校园宣讲会",
          resumeId: resumeAlgorithm.id,
          appliedAt: daysFromNow(-5),
          priority: "medium",
          nextAction: "完成在线测评",
          nextActionAt: daysFromNow(2),
          contact: "",
          notes: "测评包含空间推理、GIS 基础、Python 和英语阅读。",
        },
        {
          id: createId("application"),
          company: "星湖遥感数据",
          position: "遥感数据分析师",
          status: "applied",
          city: "北京",
          salary: "13K—20K",
          source: "招聘平台",
          resumeId: resumeData.id,
          appliedAt: daysFromNow(-2),
          priority: "medium",
          nextAction: "三天后确认简历筛选状态",
          nextActionAt: daysFromNow(3),
          contact: "",
          notes: "JD 更看重空间统计、SQL 和影像产品质量检查，项目指标需要进一步量化。",
        },
        {
          id: createId("application"),
          company: "楚天自然资源信息中心",
          position: "自然资源信息化岗",
          status: "offer",
          city: "武汉",
          salary: "8K—11K",
          source: "事业单位公告",
          resumeId: resumeGeneral.id,
          appliedAt: daysFromNow(-25),
          priority: "high",
          nextAction: "核对签约材料与体检安排",
          nextActionAt: daysFromNow(5),
          contact: "人事处",
          notes: "岗位更偏数据治理、图件整理和项目支撑，需要确认服务期和后续培养安排。",
          decision: {
            scores: {
              growth: 3,
              compensation: 2,
              stability: 5,
              location: 4,
              balance: 4,
            },
            deadline: daysFromNow(8),
            packageNote: "月薪 8K—11K，含五险一金与餐补，需确认服务期和驻场安排。",
            pros: "工作稳定，留在武汉，业务方向与自然资源信息化匹配，培养流程完整。",
            concerns: "算法实践机会较少，薪资上限有限，需要确认驻场和外业频率。",
          },
        },
        {
          id: createId("application"),
          company: "云图卫星科技",
          position: "遥感算法工程师（校招）",
          status: "offer",
          city: "深圳",
          salary: "15K—19K",
          source: "校园招聘",
          resumeId: resumeAlgorithm.id,
          appliedAt: daysFromNow(-18),
          priority: "high",
          nextAction: "对比租房成本与团队培养安排",
          nextActionAt: daysFromNow(2),
          contact: "校招 HR",
          notes: "影像智能解译团队，深度学习和工程落地要求较高，需要确认试用期考核标准。",
          decision: {
            scores: {
              growth: 5,
              compensation: 4,
              stability: 3,
              location: 3,
              balance: 2,
            },
            deadline: daysFromNow(6),
            packageNote: "月薪 15K—19K，绩效奖金另计，租房补贴待确认。",
            pros: "业务方向匹配，团队年轻，算法能力和工程能力提升快。",
            concerns: "深圳生活成本较高，上线节点前可能需要频繁加班。",
          },
        },
        {
          id: createId("application"),
          company: "北斗导航定位",
          position: "GIS 开发工程师",
          status: "rejected",
          city: "上海",
          salary: "15K—22K",
          source: "校招官网",
          resumeId: resumeData.id,
          appliedAt: daysFromNow(-20),
          priority: "low",
          nextAction: "",
          nextActionAt: "",
          contact: "",
          notes: "岗位更偏定位算法和 C++ 工程，与当前项目方向不完全匹配。保留笔试题记录，暂不继续跟进。",
        },
      ],
      interviews: [
        {
          id: createId("interview"),
          applicationId: "",
          company: "长江空间信息",
          position: "遥感算法工程师（校招）",
          date: daysFromNow(1),
          time: "14:00",
          type: "技术面",
          round: "一面",
          location: "线上会议",
          prepQuestions:
            "1. 云掩膜和阴影处理在你的项目中如何实现？\n2. 样本集如何划分，如何避免时间和空间泄漏？\n3. mIoU、总体精度和 Kappa 分别适合说明什么问题？\n4. 如果模型在新区域效果下降，你会如何排查和调整？",
          reflection: "",
          confidence: 3,
        },
        {
          id: createId("interview"),
          applicationId: "",
          company: "星湖遥感数据",
          position: "遥感数据分析师",
          date: daysFromNow(-6),
          time: "10:30",
          type: "HR 面",
          round: "初面",
          location: "电话",
          prepQuestions: "自我介绍；为什么从遥感专业转向数据产品岗；对工作城市的接受度。",
          reflection:
            "自我介绍讲得偏长，传感器和预处理细节花得太多。下次先说明目标岗位，再讲一个和空间统计、数据质量检查最相关的项目。",
          confidence: 4,
        },
      ],
      checklist: normalizeChecklist([
        { id: "resume", done: true },
        { id: "transcript", done: true },
        { id: "photo", done: true },
        {
          id: "company-materials",
          label: "目标公司材料要求",
          description: "整理长江空间信息和云图卫星科技的网申附件要求",
          done: false,
          custom: true,
        },
      ]),
      aiOutputs: [],
      createdAt: now,
      updatedAt: now,
    });
  }

  function seedDemo() {
    var state = buildDemoState();
    var resumeIds = state.resumes.map(function (resume) {
      return resume.id;
    });
    state.applications[0].resumeId = resumeIds[0];
    state.applications[1].resumeId = resumeIds[0];
    state.applications[2].resumeId = resumeIds[1];
    state.applications[3].resumeId = resumeIds[2];
    state.applications[4].resumeId = resumeIds[1];
    state.interviews[0].applicationId = state.applications[0].id;
    state.interviews[1].applicationId = state.applications[2].id;
    return save(state);
  }

  function getAiKey() {
    var sessionKey = "";
    var localKey = "";
    try {
      sessionKey = window.sessionStorage.getItem(SESSION_AI_KEY) || "";
      localKey = window.localStorage.getItem(SESSION_AI_KEY) || "";
    } catch (error) {
      return "";
    }
    return sessionKey || localKey;
  }

  function setAiKey(key, remember) {
    try {
      window.sessionStorage.setItem(SESSION_AI_KEY, key);
      if (remember) {
        window.localStorage.setItem(SESSION_AI_KEY, key);
      } else {
        window.localStorage.removeItem(SESSION_AI_KEY);
      }
    } catch (error) {
      throw new Error("无法保存 API Key，请检查浏览器存储权限");
    }
  }

  function clearAiKey() {
    try {
      window.sessionStorage.removeItem(SESSION_AI_KEY);
      window.localStorage.removeItem(SESSION_AI_KEY);
    } catch (error) {
      console.warn("清除 API Key 失败", error);
    }
  }

  function exportPayload(state) {
    var payload = clone(normalizeState(state));
    delete payload.settings.ai.rememberKey;
    return {
      product: "OfferCatcherLocal",
      exportedAt: new Date().toISOString(),
      data: payload,
    };
  }

  function validateImport(payload) {
    var data = payload && payload.data ? payload.data : payload;
    if (!data || typeof data !== "object") {
      throw new Error("备份文件不是有效对象");
    }
    if (
      !Array.isArray(data.applications) &&
      !Array.isArray(data.resumes) &&
      !Array.isArray(data.interviews)
    ) {
      throw new Error("文件中没有可识别的投递、简历或面试数据");
    }
    return normalizeState(data);
  }

  window.OfferStore = {
    STATUSES: STATUSES,
    OFFER_CRITERIA: OFFER_CRITERIA,
    DEFAULT_OFFER_WEIGHTS: DEFAULT_OFFER_WEIGHTS,
    PREP_CHECKLIST: PREP_CHECKLIST,
    STORAGE_KEY: STORAGE_KEY,
    createId: createId,
    defaultState: defaultState,
    normalizeState: normalizeState,
    load: load,
    save: save,
    reset: reset,
    seedDemo: seedDemo,
    buildDemoState: buildDemoState,
    getAiKey: getAiKey,
    setAiKey: setAiKey,
    clearAiKey: clearAiKey,
    exportPayload: exportPayload,
    validateImport: validateImport,
  };
})();
