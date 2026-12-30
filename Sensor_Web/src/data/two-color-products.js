const page = (name, date, url, points, linkLabel = "打开产品页") => ({
  name,
  date,
  url,
  linkLabel,
  points,
});

const part = (name) =>
  `https://www.hamamatsu.com/us/en/product/optical-sensors/infrared-detector/two-color-detector/${name}.html`;

const sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/k1713-05_etc_kird1040e.pdf";

const k3413Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/k3413-05_etc_kird1041e.pdf";

const k11908Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/k11908-010k_etc_kird1135e.pdf";

const k12728Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/k12728-010k_kird1128e.pdf";

const k12729Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/k12729-010k_kird1129e.pdf";

const index =
  "https://www.hamamatsu.com/us/en/product/optical-sensors/infrared-detector/two-color-detector.html";

const docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。安全注意事项 Safety consideration / Opto-semiconductors 标 34 KB/PDF，文件名是 notice_safe_e.pdf。化合物注意事项 Precautions / Compound opto-semiconductors (photosensors, light emitters) 标 390 KB/PDF，文件名是 kxx-a12047-eng.pdf。选型指南 Selection guide / Infrared detectors 标 2.2 MB/PDF，文件名是 infrared_kird0001e.pdf。技术笔记 Technical note / Compound opto-semiconductor photosensors 标 3.1 MB/PDF，文件名是 compound_kird9004e.pdf。这一页没有表面贴装注意事项，也没有二氧化碳应用笔记。";

const body = (name) =>
  `产品页没有写发布日期。导语写 Two-color detector，color 前面有连字符。页面标题和 og:title 写成 Two-color detector ${name}，型号和竖线之间有一个空格。keywords 写 Two color detectors，没有连字符，只写一次。这一页有 name="description"，内容和 og:description 相同。说明在 axis. 后面直接接 Features，Features 后面直接接连字符，连字符后面也没有空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class="Txt__Limit" 里，是一行：Wide spectral response range from UV to IR。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文。正文写 ${name} incorporates an infrared-transmitting Si photodiode mounted over an InGaAs PIN photodiode, along the same optical axis.，句首没有 The。正文后面直接是特性。特性这个 p 以 br 开头，Features 是粗体，后面是 br。三条都另起一行，行首是连字符，后面是一个空格：Wide spectral response range、Allows same optical path design、4-pin TO-5 package。下载标 Datasheet 720 KB/PDF。面包屑 aria-label 写 Two-color detector ${name}。主图 src 写成 k_k1713_series_pp_xx.jpg.thumb.252.252.jpg。主图没有 alt。没有图注。锚点是 Specifications、Dimensional outline (unit: mm) 和 Related documents。unit 的 u 是小写。这一页没有 Spectral response 锚点，也没有光谱图。JS__Load--ContentsRelated1 这一块是空的，class 含 State--Hide。一级标题写 ${name}。这一页没有 State--New。`;

const specsCommon =
  "规格表封装 Metal。冷却 Non-cooled。探测器 (1) 写 Si。感光面 (1) 写成 2.4 mm × 2.4 mm，× 是 U+00D7。峰值波长 (1) 典型 0.94 μm。光灵敏度 (1) 典型 0.45 A/W。探测器 (2) 写 InGaAs。测量条件写 Typ., Ta=25 ℃，℃ 是 U+2103，unless otherwise noted。规格表没有暗电流、分流电阻、探测率、上升时间和端子电容。外形图题写 Dimensional outline (unit: mm)。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KIRDA0147EB.svg。coreimg 文件名写成小写 kirda0147eb.svg，时间戳 1635494603429。外形图没有 alt。";

const indexCommon =
  "索引一级标题写 Two color detectors，没有连字符。页面标题写 Two color detectors | Hamamatsu Photonics。说明写 Detectors with one sensor is mounted over a second sensor along the same optical axis, in order to provide a broad spectral response range.，sensor 后面用 is。productType 写成 Non-cooled。productName 写 Two-color detector。productExp 写 Wide spectral response range from UV to IR。thumbAlt 是 null。缩略图文件名是 k_k1713_series_pp_xx.jpg，和产品页主图相同。封装的值写成 Metal。冷却的值写成 Non-cooled。手册标 720 KB。索引地址 " +
  index +
  "。联系地址末尾没有 .html。这一索引一共 10 行。";

const k3413Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。安全注意事项 Safety consideration / Opto-semiconductors 标 34 KB/PDF，文件名是 notice_safe_e.pdf。化合物注意事项 Precautions / Compound opto-semiconductors (photosensors, light emitters) 标 390 KB/PDF，文件名是 kxx-a12047-eng.pdf。选型指南 Selection guide / Infrared detectors 标 2.2 MB/PDF，文件名是 infrared_kird0001e.pdf。技术笔记 Technical note / Compound opto-semiconductor photosensors 标 3.1 MB/PDF，文件名是 compound_kird9004e.pdf。手册注意事项写的是 Metal, ceramic, plastic products，产品页没有列出这一份。";

const k3413Body = (name, gap) =>
  `产品页没有写发布日期。导语写 Two-color detector，color 前面有连字符。页面标题和 og:title 写成 Two-color detector ${name}，型号和竖线之间有一个空格。keywords 写 Two color detectors，没有连字符，只写一次。这一页有 name="description"，内容和 og:description 相同。说明在 ratio. 后面直接接 Features，Features 后面直接接连字符，连字符后面也没有空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class="Txt__Limit" 里，是一行：Wide spectral response range from UV to IR。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文。正文第一句写 The ${name} is a hybrid detector containing an infrared-transmitting Si photodiode mounted over an InGaAs PIN photodiode, along the same optical axis.，句首有 The。这一句后面是 br。第二句写 This structure delivers a wide spectral response range from 0.25 μm to nearly 1.7 μm. The built-in thermoelectric cooler maintains a constant temperature during operation, allowing precision measurement with an improved S/N ratio.。三只产品页都写成 0.25 μm to nearly 1.7 μm。规格表和手册没有写 0.25。${gap}特性写在同一个 p 里。Features 是粗体，后面是 br。三条都另起一行，行首是连字符，后面是一个空格：Wide spectral response range、Si photodiode and InGaAs PIN photodiode are arranged along the same optical axis、One-stage thermoelectrically cooled type。下载标 Datasheet 778 KB/PDF。面包屑 aria-label 写 Two-color detector ${name}。主图 src 写成 k_k3413_series_pp_xx.jpg.thumb.252.252.jpg。主图没有 alt。没有图注。锚点是 Specifications、Dimensional outline (unit: mm) 和 Related documents。unit 的 u 是小写。这一页没有 Spectral response 锚点，也没有光谱图。JS__Load--ContentsRelated1 这一块是空的，class 含 State--Hide。一级标题写 ${name}。这一页没有 State--New。`;

const k3413SpecsCommon =
  "规格表封装 Metal。封装类别 TO-8。冷却 One-stage TE-cooled。探测器 (1) 写 Si。感光面 (1) 写成 2.4 mm × 2.4 mm，× 是 U+00D7。峰值波长 (1) 典型 0.94 μm。光灵敏度 (1) 典型 0.45 A/W。探测器 (2) 写 InGaAs。测量条件写 Typ., Ta=25 ℃，℃ 是 U+2103，unless otherwise noted。手册里 InGaAs 的元件温度写成 -10 °C，产品页测量条件仍写 Ta=25 ℃。规格表没有暗电流、分流电阻、探测率、上升时间、端子电容和热敏电阻。外形图题写 Dimensional outline (unit: mm)。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KIRDA0156EE.svg。coreimg 文件名写成小写 kirda0156ee.svg，时间戳 1635494603685。外形图没有 alt。";

const k3413IndexCommon =
  "索引一级标题写 Two color detectors，没有连字符。页面标题写 Two color detectors | Hamamatsu Photonics。说明写 Detectors with one sensor is mounted over a second sensor along the same optical axis, in order to provide a broad spectral response range.，sensor 后面用 is。productType 写成 One-stage TE-cooled。productName 写 Two-color detector。productExp 写 Wide spectral response range from UV to IR。thumbAlt 是 null。缩略图文件名是 k_k3413_series_pp_xx.jpg，和产品页主图相同。封装的值写成 Metal。封装类别 TO-8。冷却的值写成 One-stage，显示写成 One-stage TE-cooled。手册标 778 KB。索引地址 " +
  index +
  "。联系地址末尾没有 .html。这一索引一共 10 行。";

const k3413SheetLead =
  "手册 " +
  k3413Sheet +
  "。文件名是 k3413-05_etc_kird1041e.pdf。pdf 信息 Title 写 Two-color detector K3413-05/-08/-09，detector 是单数。Author 没有写。封面写 Two-color detectors，detectors 是复数，再写 K3413-05/-08/-09。副题分成两行：Sensors with a wide spectral response range，下一行 from UV to IR。产品页二级标题写成 Wide spectral response range from UV to IR。正文写 The K3413-05/-08/-09 are hybrid detectors containing an infrared-transmitting Si photodiode mounted over an InGaAs PIN photodiode, along the same optical axis. This structure delivers a wide spectral response range from 0.32 μm to nearly 2.6 μm. The built-in thermoelectric cooler maintains a constant temperature during operation, allowing precision measurement with an improved S/N.，手册写 S/N，没有写 ratio，也没有写 0.25。产品页写成 0.25 μm to nearly 1.7 μm，并写成 S/N ratio。特性写 Wide spectral response range、Si photodiode and InGaAs PIN photodiode are ar-ranged along the same optical axis.、One-stage thermoelectrically cooled type。ar-ranged 在行末拆开。应用写 Spectrophotometers、Laser monitors、Flame monitors 和 Radiation thermometers。结构表封装 TO-8。冷却写成 One-stage TE-cooled。硅感光面 2.4 × 2.4，乘号是 U+00D7。热敏电阻允许功耗 0.2 mW。热电制冷允许电流 1.5 A。工作温度 -40 to +70 °C，贮存温度 -55 to +85 °C，° 是 U+00B0。电特性表头写 Typ. Ta=25 °C, unless otherwise noted。硅元件温度 25 °C。InGaAs 元件温度 -10 °C。硅光谱范围写成 0.32 to，下一行才写截止。硅峰值 0.94 μm，光灵敏度 0.45 A/W。硅暗电流典型 50、最大 100 pA，条件 VR=10 mV。硅分流电阻 200 MΩ，Ω 是 U+03A9。硅探测率 1.4 × 10^13，单位写成 cm · Hz1/2/W，中间的点是 U+00B7。硅上升时间 200 ns，注 *3 写 λ=655 nm。硅端子电容 60 pF，注 *5 写 VR=0 V, f=10 kHz。光谱响应图号 KIRDB0199EA 和 KIRDB0212EA。InGaAs 光谱图条件写成 Typ. T=-10 °C。暗电流图号 KIRDB0200EA 和 KIRDB0213EA。端子电容图号 KIRDB0202EA 和 KIRDB0214EA。分流电阻图号 KIRDB0204EA 和 KIRDB0215EA。产品页没有这些图。外形图题写 Dimensional outline (unit: mm)。图上写 Window、Si、InGaAs、InGaAs (Anode)、InGaAs (Cathode)、TE-Cooler (-)、TE-Cooler (+)、Thermistor、Si (Cathode)、Si (Anode)，并写 15.3 ± 0.2、14 ± 0.2、10 ± 0.2、10.0 ± 0.2、6.0 ± 0.2、4.4 ± 0.2、12 Min.、0.45 Lead、10.2 ± 0.2、5.1 ± 0.2。± 是 U+00B1。图号 KIRDA0156EE。产品页资源名也是 KIRDA0156EE.svg。手册注意事项列出 Disclaimer 和 Metal, ceramic, plastic products。手册技术信息写 Infrared detectors。末页写 Information described in this material is current as of November, 2015，November 后面有逗号。目录号写 Cat. No. KIRD1041E05 Nov. 2015 DN。并列出 Hamamatsu Photonics K.K. 和各地联系方式。记为约 2015 年 11 月。手册应用写 Spectrophotometers，按分光光度用途放在医疗与科学。Flame monitors 和 Radiation thermometers 对不上另外的应用标签。没有写 TOF，也没有写飞行时间。这三只是上下叠放的双色探测器，产品页没有光谱图，也不是按波段成像，所以不放在光谱探测下面。";

const sheetLead =
  "手册 " +
  sheet +
  "。文件名是 k1713-05_etc_kird1040e.pdf。pdf 信息 Title 写 Two-color detectors K1713-05/-08/-09。Author 没有写。封面写 Two-color detectors，再写 K1713-05/-08/-09。副题是一行：Wide spectral response range from UV to IR。正文写 The K1713 series incorporates an infrared-transmitting Si photodiode mounted over an InGaAs PIN photodiode, along the same optical axis.。特性写 Wide spectral response range、Allows same optical path design、4-pin TO-5 package。应用写 Spectrophotometers 和 Laser monitors。结构表封装 TO-5。冷却写成 No-cooled。产品页和索引写成 Non-cooled。硅感光面 2.4 × 2.4，乘号是 U+00D7。工作温度 -40 to +70 °C，贮存温度 -55 to +85 °C，° 是 U+00B0。注 *1 写 No dew condensation。电特性表头写 Typ. Ta=25 °C, unless otherwise noted。硅光谱范围和峰值单位写成 µm，µ 是 U+00B5。硅光灵敏度 0.45 A/W。硅暗电流典型 30 (pA)、最大 100 (pA)，条件 VR=10 mV。硅分流电阻 300 MΩ，Ω 是 U+2126。硅探测率 1.4 × 10^13，单位写成 cm · Hz1/2/W，中间的点是 U+00B7。硅上升时间 200 ns，注 *4 写 λ=655 nm。硅端子电容 60 pF，注 *6 写 VR=0 V, f=10 kHz。光谱响应图号 KIRDB0199EA 和 KIRDB0211EA。暗电流图号 KIRDB0200EA 和 KIRDB0201EA。端子电容图号 KIRDB0202EA 和 KIRDB0203EA。分流电阻图号 KIRDB0204EA 和 KIRDB0205EA。产品页没有这些图。外形图题写 Dimensional outline (unit: mm)。图上写 Window、Si、InGaAs、Si (cathode)、Si (anode)、InGaAs (cathode)、InGaAs (anode)，并写 ɸ9.1 ± 0.3、ɸ8.3 ± 0.2、ɸ6.3 ± 0.1、6.5 ± 0.3、3.2 ± 0.3、4.3 ± 0.3、30 min.、ɸ0.43 lead、ɸ5.1 ± 0.2。ɸ 是 U+0278，± 是 U+00B1。图号 KIRDA0147EB。产品页资源名也是 KIRDA0147EB.svg。手册注意事项列出 Disclaimer、Safety consideration 和 Compound opto-semiconductors (photosensors, light emitters)。手册技术笔记写 Compound semiconductor photosensors。产品页写成 Technical note / Compound opto-semiconductor photosensors。末页写 Information described in this material is current as of February, 2023，February 后面有逗号。目录号写 Cat. No. KIRD1040E05 Feb. 2023 DN。并列出 Hamamatsu Photonics K.K. 和各地联系方式。记为约 2023 年 2 月。手册应用写 Spectrophotometers，按分光光度用途放在医疗与科学。没有写 TOF，也没有写飞行时间。这三只是上下叠放的双色探测器，产品页没有光谱图，也不是按波段成像，所以不放在光谱探测下面。";

export const twoColorProducts = [
  {
    id: "k1713",
    date: "2023-02",
    companyId: "hamamatsu",
    category: "product",
    title: "K1713：滨松硅和铟镓砷双色探测器",
    summary:
      "三只产品页都没有写发布日期。手册文件名是 k1713-05_etc_kird1040e.pdf。末页写 Cat. No. KIRD1040E05 和 Feb. 2023 DN，并写 Information described in this material is current as of February, 2023，记为约 2023 年 2 月。索引 newState 都是 false，分别是第 1 行、第 2 行和第 3 行。三只都不制冷，上层都是硅，感光面 2.4 mm × 2.4 mm，峰值 0.94 μm。K1713-05 下层 InGaAs 感光面 φ0.5 mm，光谱范围 0.32 μm to 1.7 μm，封装类别 TO-5。K1713-08 下层 InGaAs 感光面 φ1 mm，光谱范围 0.32 μm to 2.6 μm，峰值 2.3 μm，封装类别 TO-5。K1713-09 下层 InGaAs 感光面 φ1 mm，光谱范围 0.32 μm to 1.7 μm，产品页封装类别写成 TO-8，特性仍写 4-pin TO-5 package。",
    applications: ["scientific"],
    technologies: [],
    models: [
      page("K1713-05", "2023-02", part("K1713-05"), [
        body("K1713-05") +
          "相关产品列出 Two-color detector K1713-08 和 Two-color detector K1713-09，同一前缀，放在这一页。",
        specsCommon +
          "封装类别 TO-5。光谱响应范围 0.32 μm to 1.7 μm。感光面 (2) 写成 φ0.5 mm，φ 是 U+03C6。峰值波长 (2) 典型 1.55 μm。光灵敏度 (2) 典型 0.55 A/W。" +
          docs,
        indexCommon +
          "这一行是第 1 行，newState 是 false。typeNameSort 写成 K01713-0005。光谱响应的值写成 0.32 μm to 1.7，显示写成 0.32 μm to 1.7 μm。下层感光面的值写成 φ0.5，显示写成 φ0.5 mm。下层峰值的值写成 1.55，显示写成 1.55 μm。封装类别 TO-5。K1713-08 和 K1713-09 是同一前缀，放在这一页。",
        sheetLead +
          "这一只下层 InGaAs 感光面 ϕ0.5，ϕ 是 U+03D5。产品页写成 φ0.5 mm。反向电压硅 5 V，InGaAs 20 V。光谱范围 0.32 to 1.7。InGaAs 峰值 1.55 µm，光灵敏度 0.55 A/W。InGaAs 暗电流典型 0.5、最大 2.5 nA，注 *2 写 VR=5 V。InGaAs 分流电阻 300 MΩ。InGaAs 探测率 3.5 × 10^12。InGaAs 上升时间 1.5 ns，注 *5 写 VR=5 V, RL=50 Ω。InGaAs 端子电容 12 pF。",
      ]),
      page("K1713-08", "2023-02", part("K1713-08"), [
        body("K1713-08") +
          "相关产品列出 Two-color detector K1713-05 和 Two-color detector K1713-09，同一前缀，放在这一页。",
        specsCommon +
          "封装类别 TO-5。光谱响应范围 0.32 μm to 2.6 μm。感光面 (2) 写成 φ1 mm，φ 是 U+03C6。峰值波长 (2) 典型 2.3 μm。光灵敏度 (2) 典型 0.6 A/W。手册峰值写成 2.30，光灵敏度写成 0.60。" +
          docs,
        indexCommon +
          "这一行是第 2 行，newState 是 false。typeNameSort 写成 K01713-0008。光谱响应的值写成 0.32 μm to 2.6，显示写成 0.32 μm to 2.6 μm。下层感光面的值写成 φ1，显示写成 φ1 mm。下层峰值的值写成 2.3，显示写成 2.3 μm。封装类别 TO-5。K1713-05 和 K1713-09 是同一前缀，放在这一页。",
        "手册仍是 " +
          sheet +
          "。这一只下层 InGaAs 感光面 ϕ1，ϕ 是 U+03D5。产品页写成 φ1 mm。反向电压硅 5 V，InGaAs 2 V。光谱范围 0.32 to 2.6。InGaAs 峰值 2.30 µm，产品页写成 2.3 μm。InGaAs 光灵敏度 0.60 A/W，产品页写成 0.6 A/W。InGaAs 暗电流典型 15 (µA)、最大 75 (µA)，注 *3 写 VR=1 V。InGaAs 分流电阻 3 (kΩ)。InGaAs 探测率 2.3 × 10^10。InGaAs 上升时间 23 ns，注 *7 写 VR=1 V, RL=50 Ω。InGaAs 端子电容 200 pF，注 *3。K1713-05 已经写在这一页。末页仍写 current as of February, 2023，Cat. No. KIRD1040E05 Feb. 2023 DN。记为约 2023 年 2 月。手册应用写 Spectrophotometers，按分光光度用途放在医疗与科学。没有写 TOF，也没有写飞行时间。这三只是上下叠放的双色探测器，产品页没有光谱图，也不是按波段成像，所以不放在光谱探测下面。",
      ]),
      page("K1713-09", "2023-02", part("K1713-09"), [
        body("K1713-09") +
          "特性仍写 4-pin TO-5 package。规格表封装类别写成 TO-8。相关产品列出 Two-color detector K1713-05 和 Two-color detector K1713-08，同一前缀，放在这一页。",
        specsCommon +
          "封装类别写成 TO-8。特性仍写 4-pin TO-5 package。手册结构表封装写成 TO-5。光谱响应范围 0.32 μm to 1.7 μm。感光面 (2) 写成 φ1 mm，φ 是 U+03C6。峰值波长 (2) 典型 1.55 μm。光灵敏度 (2) 典型 0.55 A/W。" +
          docs,
        indexCommon +
          "这一行是第 3 行，newState 是 false。typeNameSort 写成 K01713-0009。光谱响应的值写成 0.32 μm to 1.7，显示写成 0.32 μm to 1.7 μm。下层感光面的值写成 φ1，显示写成 φ1 mm。下层峰值的值写成 1.55，显示写成 1.55 μm。封装类别写成 TO-8。K1713-05 和 K1713-08 是同一前缀，放在这一页。下一行是第 4 行 K3413-05。",
        "手册仍是 " +
          sheet +
          "。这一只下层 InGaAs 感光面 ϕ1，ϕ 是 U+03D5。产品页写成 φ1 mm。反向电压硅 5 V，InGaAs 10 V。光谱范围 0.32 to 1.7。InGaAs 峰值 1.55 µm，光灵敏度 0.55 A/W。InGaAs 暗电流典型 1、最大 5 nA，注 *2 写 VR=5 V。InGaAs 分流电阻 100 MΩ。InGaAs 探测率 3.5 × 10^12。InGaAs 上升时间 7 ns，注 *5。InGaAs 端子电容 90 pF。手册结构表封装写成 TO-5，产品页封装类别写成 TO-8。K1713-05 和 K1713-08 已经写在这一页。末页仍写 current as of February, 2023，Cat. No. KIRD1040E05 Feb. 2023 DN。记为约 2023 年 2 月。手册应用写 Spectrophotometers，按分光光度用途放在医疗与科学。没有写 TOF，也没有写飞行时间。这三只是上下叠放的双色探测器，产品页没有光谱图，也不是按波段成像，所以不放在光谱探测下面。",
      ]),
    ],
  },
  {
    id: "k3413",
    date: "2015-11",
    companyId: "hamamatsu",
    category: "product",
    title: "K3413：滨松一级热电制冷双色探测器",
    summary:
      "三只产品页都没有写发布日期。手册文件名是 k3413-05_etc_kird1041e.pdf。末页写 Cat. No. KIRD1041E05 和 Nov. 2015 DN，并写 Information described in this material is current as of November, 2015，记为约 2015 年 11 月。索引 newState 都是 false，分别是第 4 行、第 5 行和第 6 行。三只都是一级热电制冷，封装类别 TO-8，上层都是硅，感光面 2.4 mm × 2.4 mm，峰值 0.94 μm。K3413-05 下层 InGaAs 感光面 φ0.5 mm，光谱范围 0.32 μm to 1.67 μm。K3413-08 下层 InGaAs 感光面 φ1 mm，光谱范围 0.32 μm to 2.57 μm，峰值 2.3 μm。K3413-09 下层 InGaAs 感光面 φ1 mm，光谱范围写成 0.32 μm to1.67 μm，to 后面没有空格。三只产品页正文都写成 0.25 μm to nearly 1.7 μm。",
    applications: ["scientific"],
    technologies: [],
    models: [
      page("K3413-05", "2015-11", part("K3413-05"), [
        k3413Body(
          "K3413-05",
          "正文后面又是一个只含不换行空格的 p，然后才是特性。特性这个 p 不以 br 开头。",
        ) +
          "相关产品列出 Two-color detector K3413-08、Two-color detector K3413-09 和 Heatsink for TE-cooled detector A3179-03。A3179-03 是散热器，不是传感器，不放进这一页。K3413-08 和 K3413-09 是同一前缀，放在这一页。",
        k3413SpecsCommon +
          "光谱响应范围 0.32 μm to 1.67 μm。感光面 (2) 写成 φ0.5 mm，φ 是 U+03C6。峰值波长 (2) 典型 1.55 μm。光灵敏度 (2) 典型 0.55 A/W。" +
          k3413Docs,
        k3413IndexCommon +
          "这一行是第 4 行，newState 是 false。typeNameSort 写成 K03413-0005。光谱响应的值写成 0.32 μm to 1.67，显示写成 0.32 μm to 1.67 μm。下层感光面的值写成 φ0.5，显示写成 φ0.5 mm。下层峰值的值写成 1.55，显示写成 1.55 μm。K3413-08 和 K3413-09 是同一前缀，放在这一页。K1713 是别的前缀，不放进这一页。",
        k3413SheetLead +
          "这一只下层 InGaAs 感光面 φ0.5，φ 是 U+03C6，和产品页相同。反向电压硅 5 V，InGaAs 20 V。光谱范围 0.32 to 1.67。InGaAs 峰值 1.55 μm，光灵敏度 0.55 A/W。InGaAs 暗电流典型 50、最大 250 pA，注 *1 写 VR=5 V。InGaAs 分流电阻 3000 MΩ。InGaAs 探测率 1.2 × 10^13。InGaAs 上升时间 1.5 ns，注 *4 写 VR=5 V, RL=50 Ω。InGaAs 端子电容 12 pF。",
      ]),
      page("K3413-08", "2015-11", part("K3413-08"), [
        k3413Body(
          "K3413-08",
          "正文后面直接是特性。特性这个 p 以 br 开头。正文仍写 0.25 μm to nearly 1.7 μm，规格表写成 0.32 μm to 2.57 μm。",
        ) +
          "相关产品列出 Two-color detector K3413-05、Two-color detector K3413-09 和 Heatsink for TE-cooled detector A3179-03。A3179-03 是散热器，不是传感器，不放进这一页。K3413-05 和 K3413-09 是同一前缀，放在这一页。",
        k3413SpecsCommon +
          "光谱响应范围 0.32 μm to 2.57 μm。感光面 (2) 写成 φ1 mm，φ 是 U+03C6。峰值波长 (2) 典型 2.3 μm。光灵敏度 (2) 典型 0.6 A/W。手册峰值写成 2.30，光灵敏度写成 0.60。" +
          k3413Docs,
        k3413IndexCommon +
          "这一行是第 5 行，newState 是 false。typeNameSort 写成 K03413-0008。光谱响应的值写成 0.32 μm to 2.57，显示写成 0.32 μm to 2.57 μm。下层感光面的值写成 φ1，显示写成 φ1 mm。下层峰值的值写成 2.3，显示写成 2.3 μm。K3413-05 和 K3413-09 是同一前缀，放在这一页。",
        "手册仍是 " +
          k3413Sheet +
          "。这一只下层 InGaAs 感光面 φ1，φ 是 U+03C6。反向电压硅 5 V，InGaAs 2 V。光谱范围 0.32 to 2.57。InGaAs 峰值 2.30 μm，产品页写成 2.3 μm。InGaAs 光灵敏度 0.60 A/W，产品页写成 0.6 A/W。InGaAs 暗电流典型 1.5 (μA)、最大 7.5 (μA)，注 *2 写 VR=1 V。InGaAs 分流电阻 0.03 MΩ。InGaAs 探测率 7.4 × 10^10。InGaAs 上升时间 23 ns，注 *4。InGaAs 端子电容 200 pF，注 *2。K3413-05 已经写在这一页。末页仍写 current as of November, 2015，Cat. No. KIRD1041E05 Nov. 2015 DN。记为约 2015 年 11 月。手册应用写 Spectrophotometers，按分光光度用途放在医疗与科学。没有写 TOF，也没有写飞行时间。这三只是上下叠放的双色探测器，产品页没有光谱图，也不是按波段成像，所以不放在光谱探测下面。",
      ]),
      page("K3413-09", "2015-11", part("K3413-09"), [
        k3413Body(
          "K3413-09",
          "正文后面直接是特性。特性这个 p 以 br 开头。",
        ) +
          "相关产品列出 Two-color detector K3413-05、Two-color detector K3413-08 和 Heatsink for TE-cooled detector A3179-03。A3179-03 是散热器，不是传感器，不放进这一页。K3413-05 和 K3413-08 是同一前缀，放在这一页。",
        k3413SpecsCommon +
          "光谱响应范围写成 0.32 μm to1.67 μm，to 后面没有空格。感光面 (2) 写成 φ1 mm，φ 是 U+03C6。峰值波长 (2) 典型 1.55 μm。光灵敏度 (2) 典型 0.55 A/W。" +
          k3413Docs,
        k3413IndexCommon +
          "这一行是第 6 行，newState 是 false。typeNameSort 写成 K03413-0009。光谱响应的值写成 0.32 μm to1.67，显示写成 0.32 μm to1.67 μm，to 后面没有空格。下层感光面的值写成 φ1，显示写成 φ1 mm。下层峰值的值写成 1.55，显示写成 1.55 μm。K3413-05 和 K3413-08 是同一前缀，放在这一页。下一行是第 7 行 K11908-010K。",
        "手册仍是 " +
          k3413Sheet +
          "。这一只下层 InGaAs 感光面 φ1，φ 是 U+03C6。反向电压硅 5 V，InGaAs 10 V。光谱范围 0.32 to 1.67。产品页和索引写成 0.32 μm to1.67 μm。InGaAs 峰值 1.55 μm，光灵敏度 0.55 A/W。InGaAs 暗电流典型 70、最大 350 pA，注 *2 写 VR=1 V。InGaAs 分流电阻 1500 MΩ。InGaAs 探测率 1.2 × 10^13。InGaAs 上升时间 7 ns，注 *4。InGaAs 端子电容 90 pF。K3413-05 和 K3413-08 已经写在这一页。末页仍写 current as of November, 2015，Cat. No. KIRD1041E05 Nov. 2015 DN。记为约 2015 年 11 月。手册应用写 Spectrophotometers，按分光光度用途放在医疗与科学。没有写 TOF，也没有写飞行时间。这三只是上下叠放的双色探测器，产品页没有光谱图，也不是按波段成像，所以不放在光谱探测下面。",
      ]),
    ],
  },
  {
    id: "k11908",
    date: "2018-09",
    companyId: "hamamatsu",
    category: "product",
    title: "K11908：滨松双铟镓砷双色探测器",
    summary:
      "产品页没有写发布日期。手册文件名是 k11908-010k_etc_kird1135e.pdf。末页写 Cat. No. KIRD1135E01 和 Sep. 2018 DN，并写 Information described in this material is current as of September 2018，记为约 2018 年 9 月。索引 newState 是 false，是第 7 行。不制冷，封装类别 TO-5。上层 InGaAs 截止 1.7 μm，感光面 2.4 mm × 2.4 mm，峰值 1.55 μm。下层 InGaAs 截止 2.55 μm，感光面 φ1.0 mm，峰值 2.1 μm。产品页和索引的光谱范围只写成 0.9 μm to 1.7 μm。正文写成 0.9 μm to 2.55 μm。",
    applications: ["scientific"],
    technologies: [],
    models: [
      page("K11908-010K", "2018-09", part("K11908-010K"), [
        "产品页没有写发布日期。导语写 Two-color detector，color 前面有连字符。页面标题和 og:title 写成 Two-color detector K11908-010K，型号和竖线之间有一个空格。keywords 写 Two color detectors，没有连字符，只写一次。这一页有 name=\"description\"，内容和 og:description 相同。说明在 noise. 后面直接接 Features，Features 后面直接接连字符，连字符后面也没有空格。说明末尾 Low dark  current 中间有两个空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Two InGaAs PIN PD with different spectral response are arranged one above the other to cover a broad wavelength range。response 是单数。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文。正文第一句写 The K11908-010K incorporates an InGaAs PIN photodiode (cutoff wavelength: λc=1.7 μm) mounted over a long wavelength type InGaAs PIN photodiode (λc=2.55 μm), along the same optical axis.，句末句号后面有一个空格，然后是 br。λ 是 U+03BB，μ 是 U+03BC。第二句写 The spectral response covered from 0.9 μm to 2.55 μm as wide range and delivers low noise.，covered 没有改成 covers。正文后面直接是特性。特性这个 p 以 br 开头，Features 是粗体，后面是 br。四条都另起一行，行首是连字符，后面是一个空格：InGaAs (λc=1.7 μm) mounted over InGaAs (λc=2.55 μm) along the same optical axis、Wide spectral response range: 0.9 μm to 2.55 μm、Low noise、Low dark current。第二条里 0.9 和 μm 之间是不换行空格，U+00A0。特性里的 Low dark current 只有一个空格。下载标 Datasheet 628 KB/PDF。面包屑 aria-label 写 Two-color detector K11908-010K。主图 src 写成 k_k11908-010k_pp_xx.jpg.thumb.252.252.jpg。主图没有 alt。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents。unit 的 u 是小写。JS__Load--ContentsRelated1 这一块是空的，class 含 State--Hide。相关产品列出 Two-color detector K13085-010K 和 Amplifier for infrared detector C4159-03。K13085-010K 前缀不同，不放进这一页。C4159-03 是放大器，不是传感器，不放进这一页。一级标题写 K11908-010K。这一页没有 State--New。",
        "规格表封装 Metal。封装类别 TO-5。冷却 Non-cooled。光谱响应范围写成 0.9 μm to 1.7 μm，只写了上层的范围。探测器 (1) 写 InGaAs。感光面 (1) 写成 2.4 mm × 2.4 mm，× 是 U+00D7。峰值波长 (1) 典型 1.55 μm。光灵敏度 (1) 典型 0.95 A/W。截止频率 (1) 典型 2 MHz。探测器 (2) 写 InGaAs。感光面 (2) 写成 φ1.0 mm，φ 是 U+03C6。峰值波长 (2) 典型 2.1 μm。光灵敏度 (2) 典型 1 A/W。截止频率 (2) 典型 6 MHz。测量条件写 Typ., Ta=25 ℃，℃ 是 U+2103，unless otherwise noted。规格表没有暗电流、分流电阻、探测率和端子电容。光谱图上方的二级标题写 Spectral response。光谱图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_15_new_Product_graph_svg/KIRDB0661EA.svg。coreimg 文件名写成小写 kirdb0661ea.svg，时间戳 1635494716402。光谱图没有 alt。外形图题写 Dimensional outline (unit: mm)。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KIRDA0218EB.svg。coreimg 文件名写成小写 kirda0218eb.svg，时间戳 1635494603180。外形图没有 alt。相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。安全注意事项 Safety consideration / Opto-semiconductors 标 34 KB/PDF，文件名是 notice_safe_e.pdf。化合物注意事项 Precautions / Compound opto-semiconductors (photosensors, light emitters) 标 390 KB/PDF，文件名是 kxx-a12047-eng.pdf。选型指南 Selection guide / Infrared detectors 标 2.2 MB/PDF，文件名是 infrared_kird0001e.pdf。技术笔记 Technical note / Compound opto-semiconductor photosensors 标 3.1 MB/PDF，文件名是 compound_kird9004e.pdf。手册注意事项写的是 Metal, ceramic, plastic package products，产品页没有列出这一份。",
        "索引一级标题写 Two color detectors，没有连字符。页面标题写 Two color detectors | Hamamatsu Photonics。说明写 Detectors with one sensor is mounted over a second sensor along the same optical axis, in order to provide a broad spectral response range.，sensor 后面用 is。这一行是第 7 行，newState 是 false。productType 写成 Non-cooled。productName 写 Two-color detector。productExp 写 Two InGaAs PIN PD with different spectral response are arranged one above the other to cover a broad wavelength range。thumbAlt 是 null。缩略图文件名是 k_k11908-010k_pp_xx.jpg，和产品页主图相同。typeNameSort 写成 K11908-0010K。光谱响应的值写成 0.9 μm to 1.7，显示写成 0.9 μm to 1.7 μm。上层感光面的值写成 2.4 mm × 2.4，显示写成 2.4 mm × 2.4 mm。上层峰值的值写成 1.55，显示写成 1.55 μm。下层感光面的值写成 φ1.0，显示写成 φ1.0 mm。下层峰值的值写成 2.1，显示写成 2.1 μm。封装的值写成 Metal。封装类别 TO-5。冷却的值写成 Non-cooled。手册标 628 KB。索引地址 " +
          index +
          "。联系地址末尾没有 .html。这一索引一共 10 行。K13085-010K 共用这份手册，前缀不同，不放进这一页。下一行是第 8 行 K12728-010K。",
        "手册 " +
          k11908Sheet +
          "。文件名是 k11908-010k_etc_kird1135e.pdf。pdf 信息 Title 写 Two-color detector K11908-010K, K13085-010K，detector 是单数。Author 没有写。封面写 Two-color detectors，detectors 是复数，再写 K11908-010K, K13085-010K。副题分成三行：Two InGaAs PIN photodiodes with different，下一行 wavelength regions have been installed above and，再下一行 below to provide a wide spectral response range。正文写 The K11908-010K and K13085-010K are two-color detectors with two InGaAs PIN photodiodes with different cutoff wavelengths installed along the same optical axis. They provide a wide spectral response range, and they make optical system design easy because their photosensitive areas are along the same optical axis.。特性写 Two InGaAs PIN photodiodes with different cutoff wavelengths are installed along the same optical axis、Wide spectral response range: 0.9 to 2.55 μm (K11908-010K)、Low noise, low dark current。第二条的 μ 是 U+03BC。应用写 Radiation thermometers、Spectrophotometry 和 Optical measurement equipment。选项写 Amplifier for infrared detector C4159-03，并写 Two amplifiers are required.。结构表窗材料 Borosilicate glass。封装 4-pin TO-5。冷却 Non-cooled。这一只上层 InGaAs (λc=1.7 µm)，感光面 2.4 × 2.4，反向电压 2 V。下层 InGaAs (λc=2.55 µm)，感光面 ϕ1.0，ϕ 是 U+03D5，反向电压 1 V。产品页写成 φ1.0 mm。工作温度 -40 to +70 °C，贮存温度 -55 to +85 °C，° 是 U+00B0，注 *1 写 No dew condensation。电特性表头写 Typ. Ta=25 °C, unless otherwise noted。上层光谱范围 0.9 to 1.7 µm，峰值 1.55 µm，光灵敏度 0.95 A/W，暗电流典型 1、最大 10 nA，分流电阻 10 MΩ，Ω 是 U+03A9，探测率 5.0 × 10^12，单位写成 cm·Hz1/2/W，中间的点是 U+00B7，截止频率 2 MHz，端子电容 1.5 nF。下层光谱范围 1.7 to 2.55 µm，峰值 2.1 µm，光灵敏度 1 A/W，暗电流典型 700、最大 3500 nA，分流电阻 14 (kΩ)，Ω 是 U+2126，探测率 7.0 × 10^10，截止频率 6 MHz，端子电容 0.5 nF。注 *2 写 VR=0 V, RL=50 Ω。注 *3 写 VR=0 V, f=1 MHz。光谱响应图号 KIRDB0661EA。窗材料透过率图号 KIRDB0606EB，图题把 Transmittance 写成 Trancemittance。光灵敏度温度特性图号 KIRDB0662EA。线性图号 KIRDB0663EA。暗电流图号 KIRDB0664EA。端子电容图号 KIRDB0665EA。分流电阻图号 KIRDB0666EA。产品页只有光谱响应图。外形图题写 Dimensional outline (unit: mm)。图上写 Photosensitive area、Window、InGaAs (λc=1.7 µm)、InGaAs (λc=A)，并写 ϕ8.3 ± 0.2、ϕ9.1 ± 0.3、ϕ6.3 ± 0.1、0.3 max.、6.5 ± 0.3、3.1 ± 0.3、4.3 ± 0.3、ϕ0.43 lead、30 min.、ϕ5.1 ± 0.2。ϕ 是 U+03D5，± 是 U+00B1。位置精度写 -0.3≤X≤+0.3 和 -0.3≤Y≤+0.3，≤ 是 U+2264。表里写 K11908-010K 的 A 是 2.55 µm。图号 KIRDA0218EB。产品页资源名也是 KIRDA0218EB.svg。手册注意事项列出 Disclaimer、Safety consideration 和 Metal, ceramic, plastic package products。末页写 Information described in this material is current as of September 2018，September 后面没有逗号。目录号写 Cat. No. KIRD1135E01 Sep. 2018 DN。并列出 Hamamatsu Photonics K.K. 和各地联系方式。记为约 2018 年 9 月。手册应用写 Spectrophotometry，按分光光度用途放在医疗与科学。Radiation thermometers 和 Optical measurement equipment 对不上另外的应用标签。没有写 TOF，也没有写飞行时间。这一只是上下叠放的双色探测器，光谱图是光灵敏度曲线，不是按波段成像，所以不放在光谱探测下面。K13085-010K 共用这份手册，前缀不同，下一页再写。",
      ]),
    ],
  },
  {
    id: "k12728",
    date: "2018-01",
    companyId: "hamamatsu",
    category: "product",
    title: "K12728：滨松陶瓷封装硅和铟镓砷双色探测器",
    summary:
      "产品页没有写发布日期。手册文件名是 k12728-010k_kird1128e.pdf。末页写 Cat. No. KIRD1128E02 和 Jan. 2018 DN，并写 Information described in this material is current as of January 2018，记为约 2018 年 1 月。索引 newState 是 false，是第 8 行。不制冷，封装 Ceramic，封装类别 Surface mount type。上层硅感光面 2.4 mm × 2.4 mm，峰值 0.96 μm。下层 InGaAs 感光面 φ1 mm，峰值 1.55 μm。产品页和索引的光谱范围写成 0.32 μm to 1.65 μm。手册副题写成 0.32 to 1.7 μm，电特性表下层写成 1.1 to 1.7 µm。",
    applications: ["scientific"],
    technologies: [],
    models: [
      page("K12728-010K", "2018-01", part("K12728-010K"), [
        "产品页没有写发布日期。导语写 Two-color detector，color 前面有连字符。页面标题和 og:title 写成 Two-color detector K12728-010K，型号和竖线之间有一个空格。keywords 写 Two color detectors，没有连字符，只写一次。这一页有 name=\"description\"，内容和 og:description 相同。说明在 soldering. 后面直接接 Features，Features 后面直接接连字符，连字符后面也没有空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Wide spectral response range: 0.32 μm to 1.65 μm, Compact ceramic package。μ 是 U+03BC。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文。正文第一句写 The K12728-010K is a two-color detector in a compact ceramic package, covering a wide spectral response range.，句末是 br。第二句写 Like the current K1713-09, it incorporates an infrared-transmitting Si photodiode mounted over an InGaAs PIN photodiode, along the same optical axis. It features low noise and low dark current and supports reflow soldering.。K1713-09 是别的前缀，不放进这一页。正文后面直接是特性。特性这个 p 以 br 开头，Features 是粗体，后面是 br。三条都另起一行，行首是连字符，后面是一个空格：Wide spectral response range、Compact, low noise, low dark current、Supports reflow soldering。下载标 Datasheet 1.0 MB/PDF。面包屑 aria-label 写 Two-color detector K12728-010K。主图 src 写成 k_k12728-010k_pp_xx.jpg.thumb.252.252.jpg。主图没有 alt。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents。unit 的 u 是小写。JS__Load--ContentsRelated1 这一块是空的，class 含 State--Hide。相关产品列出 Two-color detector K12729-010K。K12729-010K 前缀不同，不放进这一页。一级标题写 K12728-010K。这一页没有 State--New。",
        "规格表封装 Ceramic。封装类别 Surface mount type。冷却 Non-cooled。光谱响应范围写成 0.32 μm to 1.65 μm。探测器 (1) 写 Si。感光面 (1) 写成 2.4 mm × 2.4 mm，× 是 U+00D7。峰值波长 (1) 典型 0.96 μm。光灵敏度 (1) 典型 0.45 A/W。探测器 (2) 写 InGaAs。感光面 (2) 写成 φ1 mm，φ 是 U+03C6。峰值波长 (2) 典型 1.55 μm。光灵敏度 (2) 典型 0.55 A/W。测量条件写 Ta=25 ℃，℃ 是 U+2103，没有写 Typ.，也没有写 unless otherwise noted。规格表没有暗电流、截止频率、端子电容、分流电阻和探测率。光谱图上方的二级标题写 Spectral response。光谱图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_02_Characteristic Chart/k_k12728-010k_sr_xx,0.jpg，文件名里有逗号和 0。coreimg 文件名写成 k-k12728-010k-sr-xx%2C0.jpeg，时间戳 1635494156394。光谱图没有 alt。外形图题写 Dimensional outline (unit: mm)。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KIRDA0243EA.svg。coreimg 文件名写成小写 kirda0243ea.svg，时间戳 1635494616732。外形图没有 alt。相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。安全注意事项 Safety consideration / Opto-semiconductors 标 34 KB/PDF，文件名是 notice_safe_e.pdf。化合物注意事项 Precautions / Compound opto-semiconductors (photosensors, light emitters) 标 390 KB/PDF，文件名是 kxx-a12047-eng.pdf。选型指南 Selection guide / Infrared detectors 标 2.2 MB/PDF，文件名是 infrared_kird0001e.pdf。技术笔记 Technical note / Compound opto-semiconductor photosensors 标 3.1 MB/PDF，文件名是 compound_kird9004e.pdf。手册注意事项写的是 Metal, ceramic, plastic package products，产品页没有列出这一份。",
        "索引一级标题写 Two color detectors，没有连字符。页面标题写 Two color detectors | Hamamatsu Photonics。说明写 Detectors with one sensor is mounted over a second sensor along the same optical axis, in order to provide a broad spectral response range.，sensor 后面用 is。这一行是第 8 行，newState 是 false。productType 写成 Non-cooled。productName 写 Two-color detector。productExp 写 Wide spectral response range: 0.32 μm to 1.65 μm, Compact ceramic package。thumbAlt 是 null。缩略图文件名是 k_k12728-010k_pp_xx.jpg，和产品页主图相同。typeNameSort 写成 K12728-0010K。光谱响应的值写成 0.32 μm to 1.65，显示写成 0.32 μm to 1.65 μm。上层感光面的值写成 2.4 mm × 2.4，显示写成 2.4 mm × 2.4 mm。上层峰值的值写成 0.96，显示写成 0.96 μm。下层感光面的值写成 φ1，显示写成 φ1 mm。下层峰值的值写成 1.55，显示写成 1.55 μm。封装的值写成 Ceramic。封装类别的值写成 Surface mount，显示写成 Surface mount type。冷却的值写成 Non-cooled。手册标 1.0 MB。索引地址 " +
          index +
          "。联系地址末尾没有 .html。这一索引一共 10 行。K12729-010K 是别的前缀，下一行再写。下一行是第 9 行 K12729-010K。",
        "手册 " +
          k12728Sheet +
          "。文件名是 k12728-010k_kird1128e.pdf。pdf 信息 Title 写 Two-color detector K12728-010K，detector 是单数。Author 没有写。封面写 Two-color detector，再写 K12728-010K。副题分成两行：Wide spectral response range: 0.32 to 1.7 μm,，下一行 Compact ceramic package。这里的 μ 是 U+03BC。产品页二级标题写成 0.32 μm to 1.65 μm。正文写 The K12728-010K is a two-color detector in a compact ceramic package, covering a wide spectral response range. Like the current K1713-09, it incorporates an infrared-transmitting Si photodiode mounted over an InGaAs PIN photodiode, along the same optical axis. It features low noise and low dark current and supports reflow soldering.。特性写 Wide spectral response range、Compact, low noise, low dark current、Supports reflow soldering。应用写 Spectrophotometers 和 Radiation thermometers。结构表窗材料 Borosilicate glass。封装 Ceramic。硅感光面 2.4 × 2.4，乘号是 U+00D7。InGaAs 感光面 ϕ1.0，ϕ 是 U+03D5。产品页写成 φ1 mm。反向电压硅 5 V，InGaAs 10 V，条件 Ta=25 °C。工作温度 -20 to +70 °C，贮存温度 -20 to +85 °C，° 是 U+00B0，条件写 No condensation。注 *1 写 When there is a temperature difference between a product and the surrounding area in high humidity environment, dew condensation may occur on the product surface.，environment 是单数。电特性表头写 Ta=25 °C，没有写 Typ.。硅光谱范围 0.32 to 1.1 µm，µ 是 U+00B5。InGaAs 光谱范围 1.1 to 1.7 µm。硅峰值 0.96 µm，InGaAs 峰值 1.55 µm。硅光灵敏度最小 0.3、典型 0.45 A/W。InGaAs 光灵敏度最小 0.3、典型 0.55 A/W。硅暗电流典型 30、最大 100 pA。InGaAs 暗电流典型 80、最大 400 pA。硅截止频率最小 1、典型 2 MHz。InGaAs 截止频率最小 5、典型 10 MHz。硅端子电容典型 60、最大 110 pF。InGaAs 端子电容典型 130、最大 200 pF。硅分流电阻最小 100、典型 300 MΩ，Ω 是 U+03A9。InGaAs 分流电阻最小 25、典型 125 MΩ。硅探测率最小 5 × 10^12、典型 1.4 × 10^13。InGaAs 探测率最小 5 × 10^11、典型 3.5 × 10^12。单位写成 cm∙Hz1/2/W，中间的点是 U+2219。光谱响应图号 KIRDB0598EC。窗材料透过率图号 KIRDB0599EA。光灵敏度温度特性图号 KIRDB0645EA。暗电流图号 KIRDB0600EA。端子电容图号 KIRDB0601EA。分流电阻图号 KIRDB0602EA。产品页只有光谱响应图，而且是 jpg。外形图题写 Dimensional outline (unit: mm)。这一页页眉另写 Dimensional outlines (S12571-025C/-050C/-100C, unit: mm)，型号不是这一只。图上写 Index mark、Window、Photosensitive area Si、Photosensitive area InGaAs，并写 ϕ6.6 ± 0.2、ϕ8.0 ± 0.15、ϕ7.0 ± 0.1、0.7 ± 0.1、1.6 ± 0.2、2.4 ± 0.3、2.0 ± 0.2、3.7 ± 0.2、2.5 ± 0.2、0.5 ± 0.1。ϕ 是 U+03D5，± 是 U+00B1。位置精度写 -0.3≤X≤+0.3 和 -0.3≤Y≤+0.3，≤ 是 U+2264。图号 KIRDA0243EA。产品页资源名也是 KIRDA0243EA.svg。推荐焊盘图题写 Recommended land mark pattern (unit: mm)，图号 KIRDC0119EA。回流曲线图号 KIRDC0120EA，并写 260 °C max。手册写 After unpacking, store the device in an environment at a temperature range of 5 to 30 °C and a humidity of 60% or less, and perform reflow soldering within 4 weeks.。手册注意事项列出 Disclaimer、Safety consideration 和 Metal, ceramic, plastic package products。手册技术信息写 Infrared detectors。末页写 Information described in this material is current as of January 2018，January 后面没有逗号。目录号写 Cat. No. KIRD1128E02 Jan. 2018 DN。并列出 Hamamatsu Photonics K.K. 和各地联系方式。记为约 2018 年 1 月。手册应用写 Spectrophotometers，按分光光度用途放在医疗与科学。Radiation thermometers 对不上另外的应用标签。没有写 TOF，也没有写飞行时间。这一只是上下叠放的双色探测器，光谱图是光灵敏度曲线，不是按波段成像，所以不放在光谱探测下面。",
      ]),
    ],
  },
  {
    id: "k12729",
    date: "2017-12",
    companyId: "hamamatsu",
    category: "product",
    title: "K12729：滨松陶瓷封装双铟镓砷双色探测器",
    summary:
      "产品页没有写发布日期。手册文件名是 k12729-010k_kird1129e.pdf。末页写 Cat. No. KIRD1129E02 和 Dec. 2017 DN，并写 Information described in this material is current as of December 2017，记为约 2017 年 12 月。索引 newState 是 false，是第 9 行。不制冷，封装 Ceramic，封装类别 Surface mount type。上层 InGaAs 截止 1.7 μm，感光面 2.4 mm × 2.4 mm，峰值 1.55 μm。下层 InGaAs 截止 2.55 μm，感光面 φ1.0 mm，峰值 2.1 μm。产品页、索引和手册副题都把光谱范围写成 0.9 μm to 2.55 μm。",
    applications: ["scientific"],
    technologies: [],
    models: [
      page("K12729-010K", "2017-12", part("K12729-010K"), [
        "产品页没有写发布日期。导语写 Two-color detector，color 前面有连字符。页面标题和 og:title 写成 Two-color detector K12729-010K，型号和竖线之间有一个空格。keywords 写 Two color detectors，没有连字符，只写一次。这一页有 name=\"description\"，内容和 og:description 相同。说明在 soldering. 后面直接接 Features，Features 后面直接接连字符，连字符后面也没有空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Wide spectral response range: 0.9 μm to 2.55 μm, Compact ceramic package。μ 是 U+03BC。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文。正文第一句写 The K12729-010K is a two-color detector in a compact ceramic package, covering a wide spectral response range.，句末是 br。第二句写 Like the current K11908-010K, it incorporates two InGaAs PIN photodiodes with different spectral response, along the same optical axis. It features low noise and low dark current and supports reflow soldering.。K11908-010K 是别的前缀，不放进这一页。正文后面直接是特性。特性这个 p 以 br 开头，Features 是粗体，后面是 br。三条都另起一行，行首是连字符，后面是一个空格：Wide spectral response range、Compact, low noise, low dark current、Supports reflow soldering。下载标 Datasheet 984 KB/PDF。面包屑 aria-label 写 Two-color detector K12729-010K。主图 src 写成 k_k12729-010k_pp_xx.jpg.thumb.252.252.jpg。主图没有 alt。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents。unit 的 u 是小写。JS__Load--ContentsRelated1 这一块是空的，class 含 State--Hide。相关产品列出 Two-color detector K12728-010K。K12728-010K 前缀不同，不放进这一页。一级标题写 K12729-010K。这一页没有 State--New。",
        "规格表封装 Ceramic。封装类别 Surface mount type。冷却 Non-cooled。光谱响应范围写成 0.9 μm to 2.55 μm。探测器 (1) 写 InGaAs。感光面 (1) 写成 2.4 mm × 2.4 mm，× 是 U+00D7。峰值波长 (1) 典型 1.55 μm。光灵敏度 (1) 典型 0.95 A/W。截止频率 (1) 典型 2 MHz。探测器 (2) 写 InGaAs。感光面 (2) 写成 φ1.0 mm，φ 是 U+03C6。峰值波长 (2) 典型 2.1 μm。光灵敏度 (2) 典型 1 A/W。截止频率 (2) 典型 6 MHz。测量条件写 Ta=25 ℃，℃ 是 U+2103，没有写 Typ.，也没有写 unless otherwise noted。规格表没有暗电流、端子电容、分流电阻和探测率。光谱图上方的二级标题写 Spectral response。光谱图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_15_new_Product_graph_svg/KIRDB0479EB.svg。coreimg 文件名写成小写 kirdb0479eb.svg，时间戳 1635494732948。光谱图没有 alt。外形图题写 Dimensional outline (unit: mm)。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KIRDA0244EA.svg。coreimg 文件名写成小写 kirda0244ea.svg，时间戳 1635494616985。外形图没有 alt。相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。安全注意事项 Safety consideration / Opto-semiconductors 标 34 KB/PDF，文件名是 notice_safe_e.pdf。化合物注意事项 Precautions / Compound opto-semiconductors (photosensors, light emitters) 标 390 KB/PDF，文件名是 kxx-a12047-eng.pdf。选型指南 Selection guide / Infrared detectors 标 2.2 MB/PDF，文件名是 infrared_kird0001e.pdf。技术笔记 Technical note / Compound opto-semiconductor photosensors 标 3.1 MB/PDF，文件名是 compound_kird9004e.pdf。手册注意事项写的是 Metal, ceramic, plastic package products，产品页没有列出这一份。",
        "索引一级标题写 Two color detectors，没有连字符。页面标题写 Two color detectors | Hamamatsu Photonics。说明写 Detectors with one sensor is mounted over a second sensor along the same optical axis, in order to provide a broad spectral response range.，sensor 后面用 is。这一行是第 9 行，newState 是 false。productType 写成 Non-cooled。productName 写 Two-color detector。productExp 写 Wide spectral response range: 0.9 μm to 2.55 μm, Compact ceramic package。thumbAlt 是 null。缩略图文件名是 k_k12729-010k_pp_xx.jpg，和产品页主图相同。typeNameSort 写成 K12729-0010K。光谱响应的值写成 0.9 μm to 2.55，显示写成 0.9 μm to 2.55 μm。上层感光面的值写成 2.4 mm × 2.4，显示写成 2.4 mm × 2.4 mm。上层峰值的值写成 1.55，显示写成 1.55 μm。下层感光面的值写成 φ1.0，显示写成 φ1.0 mm。下层峰值的值写成 2.1，显示写成 2.1 μm。封装的值写成 Ceramic。封装类别的值写成 Surface mount，显示写成 Surface mount type。冷却的值写成 Non-cooled。手册标 984 KB。索引地址 " +
          index +
          "。联系地址末尾没有 .html。这一索引一共 10 行。K13085-010K 是别的前缀，下一行再写。下一行是第 10 行 K13085-010K。",
        "手册 " +
          k12729Sheet +
          "。文件名是 k12729-010k_kird1129e.pdf。pdf 信息 Title 写 Two-color detector K12729-010K，detector 是单数。Author 没有写。封面写 Two-color detector，再写 K12729-010K。副题分成两行：Wide spectral response range: 0.9 to 2.55 µm，下一行 Compact ceramic package。这里的 µ 是 U+00B5。产品页二级标题写成 0.9 μm to 2.55 μm。正文写 The K12729-010K is a two-color detector in a compact ceramic package, covering a wide spectral response range. Like the current K11908-010K, it incorporates two InGaAs PIN photodiodes with different spectral response, along the same optical axis. It features low noise and low dark current and supports reflow soldering.。特性写 Wide spectral response range、Compact, low noise, low dark current、Supports reflow soldering。应用写 Spectrophotometers 和 Radiation thermometers。结构表窗材料 Borosilicate glass。封装 Ceramic。上层 InGaAs (λc=1.7 µm)，感光面 2.4 × 2.4，乘号是 U+00D7，反向电压 2 V。下层 InGaAs (λc=2.55 µm)，感光面 ϕ1.0，ϕ 是 U+03D5，反向电压 1 V。产品页写成 φ1.0 mm。工作温度 -20 to +70 °C，贮存温度 -20 to +85 °C，° 是 U+00B0，条件写 No condensation。注 *1 写 When there is a temperature difference between a product and the surrounding area in high humidity environment, dew condensation may occur on the product surface.，environment 是单数。电特性表头写 Ta=25 °C，没有写 Typ.。上层光谱范围 0.9 to 1.7 µm。下层光谱范围 1.7 to 2.55 µm。上层峰值 1.55 µm，下层峰值 2.1 µm。上层光灵敏度最小 0.85、典型 0.95 A/W。下层光灵敏度最小 0.7、典型 1.0 A/W。上层暗电流典型 1、最大 10 nA。下层暗电流典型 0.7、最大 3.5 µA。上层截止频率最小 1、典型 2 MHz。下层截止频率最小 2、典型 6 MHz。截止频率条件写 VR=0 V, RL=50 Ω，Ω 是 U+2126。上层端子电容典型 1.5、最大 2.5 nF。下层端子电容典型 0.5、最大 1 nF。上层分流电阻最小 1、典型 10 MΩ。下层分流电阻最小 2.8、典型 14 kΩ。上层探测率最小 1 × 10^12、典型 5 × 10^12。下层探测率最小 2 × 10^10、典型 7 × 10^10。单位写成 cm∙Hz1/2/W，中间的点是 U+2219。光谱响应图号 KIRDB0479EB。窗材料透过率图号 KIRDB0606EB，图题把 material 写成 matrial。光灵敏度温度特性图号 KIRDB0495EB，条件写 Typ. VR=0 V, Ta=15 to 65 °C。暗电流图号 KIRDB0603EA。端子电容图号 KIRDB0604EA。分流电阻图号 KIRDB0605EA。产品页只有光谱响应图。外形图题写 Dimensional outline (unit: mm)。这一页页眉另写 Dimensional outlines (S12571-025C/-050C/-100C, unit: mm)，型号不是这一只。图上写 Index mark、Window、Photosensitive area InGaAs (λc=1.7 μm)，下层写成 Photosensitive area InGaAs (λ=2.5 μm)，没有写 c，也没有写 2.55。图上还写 ϕ6.6 ± 0.2、ϕ8.0 ± 0.15、ϕ7.0 ± 0.1、0.7 ± 0.1、1.4 ± 0.2、2.4 ± 0.3、2.0 ± 0.2、3.7 ± 0.2、2.5 ± 0.2、0.5 ± 0.1。ϕ 是 U+03D5，± 是 U+00B1。位置精度写 -0.3≤X≤+0.3 和 -0.3≤Y≤+0.3，≤ 是 U+2264。图号 KIRDA0244EA。产品页资源名也是 KIRDA0244EA.svg。推荐焊盘图题写 Recommended land mark pattern (unit: mm)，图号 KIRDC0121EA。回流曲线图号 KIRDC0122EA，并写 260 °C max。手册写 After unpacking, store the device in an environment at a temperature range of 5 to 30 °C and a humidity of 60% or less, and perform reflow soldering within 4 weeks.。手册注意事项列出 Disclaimer、Safety consideration 和 Metal, ceramic, plastic package products。手册技术信息写 Infrared detectors。末页写 Information described in this material is current as of December 2017，December 后面没有逗号。目录号写 Cat. No. KIRD1129E02 Dec. 2017 DN。并列出 Hamamatsu Photonics K.K. 和各地联系方式。记为约 2017 年 12 月。手册应用写 Spectrophotometers，按分光光度用途放在医疗与科学。Radiation thermometers 对不上另外的应用标签。没有写 TOF，也没有写飞行时间。这一只是上下叠放的双色探测器，光谱图是光灵敏度曲线，不是按波段成像，所以不放在光谱探测下面。",
      ]),
    ],
  },
  {
    id: "k13085",
    date: "2018-09",
    companyId: "hamamatsu",
    category: "product",
    title: "K13085：滨松截止波长 1.85 μm 的双铟镓砷双色探测器",
    summary:
      "产品页没有写发布日期。手册文件名是 k11908-010k_etc_kird1135e.pdf，和 K11908-010K 共用。末页写 Cat. No. KIRD1135E01 和 Sep. 2018 DN，并写 Information described in this material is current as of September 2018，记为约 2018 年 9 月。索引 newState 是 false，是第 10 行。不制冷，封装类别 TO-5。上层 InGaAs 截止 1.7 μm，感光面 2.4 mm × 2.4 mm，峰值 1.55 μm。下层 InGaAs 截止 1.85 μm，感光面 φ1.0 mm，峰值 1.75 μm。产品页和索引的光谱范围写成 0.9 μm to 1.85 μm。手册特性里的宽光谱范围写成 0.9 to 2.55 μm，并注明是 K11908-010K。",
    applications: ["scientific"],
    technologies: [],
    models: [
      page("K13085-010K", "2018-09", part("K13085-010K"), [
        "产品页没有写发布日期。导语写 Two-color detector，color 前面有连字符。页面标题和 og:title 写成 Two-color detector K13085-010K，型号和竖线之间有一个空格。keywords 写 Two color detectors，没有连字符，只写一次。这一页有 name=\"description\"，内容和 og:description 相同。说明写 because its photosensitive areas is along the same optical axis，areas 后面用 is。说明在 axis. 后面直接接 Features，Features 后面直接接连字符，连字符后面也没有空格。说明末尾 Low dark  current 中间有两个空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Two InGaAs PIN photodiodes with different wavelength regions have been installed above and below to provide a wide spectral response range。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文。正文第一句写 The K13085-010K is a two-color detector with two InGaAs PIN photodiodes with different cutoff wavelengths installed along the same optical axis.，句末是 br。第二句写 It provides a wide spectral response range, and it makes optical system design easy because its photosensitive areas is along the same optical axis.。正文后面直接是特性。特性这个 p 以 br 开头，Features 是粗体，后面是 br。三条都另起一行，行首是连字符，后面是一个空格：Two InGaAs PIN photodiodes with different cutoff wavelengths are installed along the same optical axis、Low noise、Low dark current。特性里的 Low dark current 只有一个空格。下载标 Datasheet 628 KB/PDF。面包屑 aria-label 写 Two-color detector K13085-010K。主图 src 写成 k_k11908-010k_pp_xx.jpg.thumb.252.252.jpg，文件名是 K11908，不是这一只。主图没有 alt。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents。unit 的 u 是小写。JS__Load--ContentsRelated1 这一块是空的，class 含 State--Hide。相关产品列出 Two-color detector K11908-010K 和 Amplifier for infrared detector C4159-03。K11908-010K 前缀不同，不放进这一页。C4159-03 是放大器，不是传感器，不放进这一页。一级标题写 K13085-010K。这一页没有 State--New。",
        "规格表封装 Metal。封装类别 TO-5。冷却 Non-cooled。光谱响应范围写成 0.9 μm to 1.85 μm。探测器 (1) 写 InGaAs。感光面 (1) 写成 2.4 mm × 2.4 mm，× 是 U+00D7。峰值波长 (1) 典型 1.55 μm。光灵敏度 (1) 典型 0.95 A/W。截止频率 (1) 典型 2 MHz。探测器 (2) 写 InGaAs。感光面 (2) 写成 φ1.0 mm，φ 是 U+03C6。峰值波长 (2) 典型 1.75 μm。光灵敏度 (2) 典型 0.8 A/W。截止频率 (2) 典型 10 MHz。测量条件写 Typ., Ta=25 ℃，℃ 是 U+2103，unless otherwise noted。规格表没有暗电流、分流电阻、探测率和端子电容。光谱图上方的二级标题写 Spectral response。光谱图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_15_new_Product_graph_svg/KIRDB0661EA.svg。coreimg 文件名写成小写 kirdb0661ea.svg，时间戳 1635494716402。光谱图没有 alt。外形图题写 Dimensional outline (unit: mm)。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KIRDA0218EB.svg。coreimg 文件名写成小写 kirda0218eb.svg，时间戳 1635494603180。外形图没有 alt。相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。安全注意事项 Safety consideration / Opto-semiconductors 标 34 KB/PDF，文件名是 notice_safe_e.pdf。化合物注意事项 Precautions / Compound opto-semiconductors (photosensors, light emitters) 标 390 KB/PDF，文件名是 kxx-a12047-eng.pdf。选型指南 Selection guide / Infrared detectors 标 2.2 MB/PDF，文件名是 infrared_kird0001e.pdf。技术笔记 Technical note / Compound opto-semiconductor photosensors 标 3.1 MB/PDF，文件名是 compound_kird9004e.pdf。手册注意事项写的是 Metal, ceramic, plastic package products，产品页没有列出这一份。",
        "索引一级标题写 Two color detectors，没有连字符。页面标题写 Two color detectors | Hamamatsu Photonics。说明写 Detectors with one sensor is mounted over a second sensor along the same optical axis, in order to provide a broad spectral response range.，sensor 后面用 is。这一行是第 10 行，newState 是 false。productType 写成 Non-cooled。productName 写 Two-color detector。productExp 写 Two InGaAs PIN photodiodes with different wavelength regions have been installed above and below to provide a wide spectral response range。thumbAlt 是 null。缩略图文件名是 k_k11908-010k_pp_xx.jpg，和产品页主图相同，文件名是 K11908。typeNameSort 写成 K13085-0010K。光谱响应的值写成 0.9 μm to 1.85，显示写成 0.9 μm to 1.85 μm。上层感光面的值写成 2.4 mm × 2.4，显示写成 2.4 mm × 2.4 mm。上层峰值的值写成 1.55，显示写成 1.55 μm。下层感光面的值写成 φ1.0，显示写成 φ1.0 mm。下层峰值的值写成 1.75，显示写成 1.75 μm。封装的值写成 Metal。封装类别 TO-5。冷却的值写成 Non-cooled。手册标 628 KB。索引地址 " +
          index +
          "。联系地址末尾没有 .html。这一索引一共 10 行。这一行是最后一行。K11908-010K 共用这份手册，前缀不同，已经单独成页。",
        "手册 " +
          k11908Sheet +
          "。文件名是 k11908-010k_etc_kird1135e.pdf。pdf 信息 Title 写 Two-color detector K11908-010K, K13085-010K，detector 是单数。Author 没有写。封面写 Two-color detectors，detectors 是复数，再写 K11908-010K, K13085-010K。副题分成三行：Two InGaAs PIN photodiodes with different，下一行 wavelength regions have been installed above and，再下一行 below to provide a wide spectral response range。正文写 The K11908-010K and K13085-010K are two-color detectors with two InGaAs PIN photodiodes with different cutoff wavelengths installed along the same optical axis. They provide a wide spectral response range, and they make optical system design easy because their photosensitive areas are along the same optical axis.。产品页第二句写成 because its photosensitive areas is。特性写 Two InGaAs PIN photodiodes with different cutoff wavelengths are installed along the same optical axis、Wide spectral response range: 0.9 to 2.55 μm (K11908-010K)、Low noise, low dark current。第二条的 μ 是 U+03BC，并且括号里只写了 K11908-010K。应用写 Radiation thermometers、Spectrophotometry 和 Optical measurement equipment。选项写 Amplifier for infrared detector C4159-03，并写 Two amplifiers are required.。结构表窗材料 Borosilicate glass。封装 4-pin TO-5。冷却 Non-cooled。这一只上层 InGaAs (λc=1.7 µm)，感光面 2.4 × 2.4，反向电压 2 V。下层 InGaAs (λc=1.85 µm)，感光面 ϕ1.0，ϕ 是 U+03D5，反向电压 1 V。产品页写成 φ1.0 mm。工作温度 -40 to +70 °C，贮存温度 -55 to +85 °C，° 是 U+00B0，注 *1 写 No dew condensation。电特性表头写 Typ. Ta=25 °C, unless otherwise noted。上层光谱范围 0.9 to 1.7 µm，峰值 1.55 µm，光灵敏度 0.95 A/W，暗电流典型 1、最大 10 nA，分流电阻 10 MΩ，Ω 是 U+03A9，探测率 5.0 × 10^12，单位写成 cm·Hz1/2/W，中间的点是 U+00B7，截止频率 2 MHz，端子电容 1.5 nF。下层光谱范围 1.7 to 1.85 µm，峰值 1.75 µm，光灵敏度 0.8 A/W，暗电流典型 2、最大 10 nA，分流电阻 5 MΩ，探测率 1.0 × 10^12，截止频率 10 MHz，端子电容 0.23 nF。注 *2 写 VR=0 V, RL=50 Ω，Ω 是 U+2126。注 *3 写 VR=0 V, f=1 MHz。光谱响应图号 KIRDB0661EA，图上同时画出 λc=1.7 µm、λc=1.85 µm 和 λc=2.55 µm。窗材料透过率图号 KIRDB0606EB，图题把 Transmittance 写成 Trancemittance。光灵敏度温度特性图号 KIRDB0662EA。线性图号 KIRDB0663EA。暗电流图号 KIRDB0664EA。端子电容图号 KIRDB0665EA。分流电阻图号 KIRDB0666EA。产品页只有光谱响应图。外形图题写 Dimensional outline (unit: mm)。图上写 Photosensitive area、Window、InGaAs (λc=1.7 µm)、InGaAs (λc=A)，并写 ϕ8.3 ± 0.2、ϕ9.1 ± 0.3、ϕ6.3 ± 0.1、0.3 max.、6.5 ± 0.3、3.1 ± 0.3、4.3 ± 0.3、ϕ0.43 lead、30 min.、ϕ5.1 ± 0.2。ϕ 是 U+03D5，± 是 U+00B1。位置精度写 -0.3≤X≤+0.3 和 -0.3≤Y≤+0.3，≤ 是 U+2264。表里写 K13085-010K 的 A 是 1.85 µm。图号 KIRDA0218EB。产品页资源名也是 KIRDA0218EB.svg。手册注意事项列出 Disclaimer、Safety consideration 和 Metal, ceramic, plastic package products。末页写 Information described in this material is current as of September 2018，September 后面没有逗号。目录号写 Cat. No. KIRD1135E01 Sep. 2018 DN。并列出 Hamamatsu Photonics K.K. 和各地联系方式。记为约 2018 年 9 月。手册应用写 Spectrophotometry，按分光光度用途放在医疗与科学。Radiation thermometers 和 Optical measurement equipment 对不上另外的应用标签。没有写 TOF，也没有写飞行时间。这一只是上下叠放的双色探测器，光谱图是光灵敏度曲线，不是按波段成像，所以不放在光谱探测下面。K11908-010K 共用这份手册，前缀不同，已经单独成页。",
      ]),
    ],
  },
];
