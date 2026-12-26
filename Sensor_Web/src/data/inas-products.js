const page = (name, date, url, points, linkLabel = "打开产品页") => ({
  name,
  date,
  url,
  linkLabel,
  points,
});

const part = (name) =>
  `https://www.hamamatsu.com/us/en/product/optical-sensors/infrared-detector/inas-photovoltaic-detector/${name}.html`;

const sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/p10090-01_etc_kird1099e.pdf";

const index =
  "https://www.hamamatsu.com/us/en/product/optical-sensors/infrared-detector/inas-photovoltaic-detector.html";

export const inasProducts = [
  {
    id: "p10090",
    date: "2026-12",
    companyId: "hamamatsu",
    category: "product",
    title: "P10090：滨松 InAs 光伏红外探测器",
    summary:
      "四只产品页都没有写发布日期。手册文件名是 p10090-01_etc_kird1099e.pdf。末页写 Cat. No. KIRD1099E16 和 Dec. 2026 DN，并写 Information described in this material is current as of December 2026，记为约 2026 年 12 月。索引把 P10090-01CN 标成新，是第 1 行。四只感光面都是 φ1 mm。P10090-01CN 和 P10090-01 不制冷，峰值 3.35 μm，截止 3.65 μm。P10090-11 是一级热电制冷，峰值 3.3 μm，截止 3.55 μm。P10090-21 是两级热电制冷，峰值 3.25 μm，截止 3.45 μm。",
    applications: ["scientific"],
    technologies: [],
    models: [
      page("P10090-01CN", "2026-12", part("P10090-01CN"), [
        "产品页没有写发布日期。导语写 InAs photovoltaic detector。页面标题和 og:title 写成 InAs photovoltaic detector P10090-01CN，型号和竖线之间有一个空格。keywords 写 InAs photovoltaic detectors。这一页没有 name=\"description\"。og:description 是空标签，没有 content。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Low noise and high reliability IR detectors (up to 3 μm band)。μ 是 U+03BC。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文。第一句写 InAs photovoltaic detectors have high sensitivity in the infrared region around 3 μm as with PbS photoconductive detectors, and also feature low noise, high speed and high reliability.。下一行写 P10090-01CN is a non-cooled InAs photovoltaic detector.，P10090-01CN 前面没有 The。特性前面是 br，Features 是粗体，后面是 br。四条都紧挨连字符：Low noise、High detectivity、High reliability、Available in multi-element arrays (custom product)。下载标 Datasheet 802 KB/PDF。aria-label 写 InAs photovoltaic detector P10090-01CN。主图 src 写成 k_p10090-01cn_pp_xx.jpg/_jcr_content/renditions/thumb-k_p10090-01cn_pp_xx.jpg，没有 .thumb.252.252。主图没有 alt。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents。unit 的 u 是小写。相关产品只列出 Amplifier for infrared detector C4159-07。C4159-07 是放大器，不是传感器，不放进这一页。一级标题写 P10090-01CN。一级标题旁边有红色 New 标记。",
        "规格表元件数 1。感光面 φ1 mm，φ 是 U+03C6。封装 Ceramic。封装类别 Surface mount type。冷却 Non-cooled。峰值波长典型 3.35 μm。截止波长典型 3.65 μm。光灵敏度典型 1 A/W。探测率典型 4.5 × 10<sup>9</sup> cm・Hz<sup>1/2</sup>/W，× 是 U+00D7，中间的点是 U+30FB。上升时间典型 0.7 μs。测量条件写 Typ., unless otherwise noted。光谱图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_15_new_Product_graph_svg/KIRDB0356.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kirdb0356.svg，时间戳 1792562311097。光谱图没有 alt。外形图题写 Dimensional outline (unit: mm)。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KIRDA0301.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kirda0301.svg，时间戳 1792562311178。外形图没有 alt。相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。安全注意事项 Safety consideration / Opto-semiconductors 标 34 KB/PDF，文件名是 notice_safe_e.pdf。化合物注意事项 Precautions / Compound opto-semiconductors (photosensors, light emitters) 标 390 KB/PDF，文件名是 kxx-a12047-eng.pdf。表面贴装注意事项 Precautions / Surface mount type products 标 407 KB/PDF，文件名是 kxx-a12029-eng.pdf。选型指南 Selection guide / Infrared detectors 标 2.2 MB/PDF，文件名是 infrared_kird0001e.pdf。技术笔记 Technical note / Compound opto-semiconductor photosensors 标 3.1 MB/PDF，文件名是 compound_kird9004e.pdf。",
        "索引一级标题写 InAs photovoltaic detectors。页面标题写 InAs photovoltaic detectors | Hamamatsu Photonics。说明写 High-speed, low-noise infrared detectors capable of detecting infrared light up to approximately 3.5 μm.。这一行是第 1 行，newState 是 true。productName 写 InAs photovoltaic detector。productExp 写 Low noise and high reliability IR detectors (up to 3 μm band)。thumbAlt 是 null。缩略图文件名是 k_p10090-01cn_pp_xx.jpg。typeNameSort 写成 P10090-0001CN。感光面的值写成 φ1，显示才补上 mm。封装 Ceramic。冷却 Non-cooled。截止波长 3.65 μm。峰值 3.35 μm。光灵敏度 1 A/W。探测率 4.5 × 10<sup>9</sup> cm・Hz<sup>1/2</sup>/W。上升时间 0.7 μs。手册标 802 KB。索引地址 " +
          index +
          "。同一索引还有 P7163，前缀不同，不放进这一页。P10090-01、P10090-11 和 P10090-21 是同一前缀，放在这一页。",
        "手册 " +
          sheet +
          "。文件名是 p10090-01_etc_kird1099e.pdf。pdf 信息里的 Title 写 InAs photovoltaic detectors P10090 series, P7163。Author 没有写。封面写 InAs photovoltaic detectors，再写 P10090 series, P7163。副题和产品页二级标题相同。正文写 Various types are available, including non-cooled type (P10090-01CN/-01), thermoelectrically cooled type (P10090-11/-21), and liquid nitrogen cooled type (P7163) that delivers high performance.。特性写 Low noise、High detectivity (D*)、High reliability、Available in multi-element arrays (custom product)。应用写 Gas analysis、Laser detection、Infrared spectrometer、Radiation thermometer。结构表把 P10090-01CN 标成 NEW。窗材料 None。封装 Ceramic。冷却 Non-cooled。感光面写成 ϕ1，ϕ 是 U+03D5。热电制冷电流和热敏电阻功耗都是横线。反向电压 0.5 V。工作温度和贮存温度都是 -40 to +80 °C，° 是 U+00B0。最大入射光 0.6 W。注 *1 的文本层把 No 拆开。电特性表芯片温度 25 °C。峰值 3.35 µm，截止 3.65 µm，µm 是 U+00B5。光灵敏度 1.0 A/W。分流电阻最小 40 Ω、典型 70 Ω，Ω 是 U+2126。探测率最小 3.0 × 10^9、典型 4.5 × 10^9，单位写成 cm · Hz1/2/W，中间的点是 U+00B7。噪声等效功率 1.5 × 10-11 W/Hz1/2。上升时间 0.70 µs，条件 VR=0 V，RL=50 Ω，0 to 63 %。产品页上升时间写成 0.7 μs。光谱图号 KIRDB0356EE 和 KIRDB0381EC。图例写 P10090-01, P10090-01CN series，Tchip=25 °C。外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。P10090-01CN 图上写 Photosensitive area ɸ1.0，ɸ 是 U+0278。图号 KIRDA0301EA。包装写 Reel (conforms to JEITA ET-7200)，数量 100 pcs/reel。回流焊峰值 240 °C max.。相关产品写放大器 C4159-07 用于 P10090-01CN/-01。末页写 Information described in this material is current as of December 2026。目录号写 Cat. No. KIRD1099E16。日期写 Dec. 2026 DN。并写 Created in Japan。记为约 2026 年 12 月。产品页峰值、截止、光灵敏度、探测率和上升时间对得上手册。手册应用写 Infrared spectrometer，对得上医疗与科学。Gas analysis、Laser detection 和 Radiation thermometer 对不上本站的应用标签。没有写 TOF，也没有写飞行时间。这一只是单点中红外探测器，不是按波段成像，所以不放在光谱探测下面。",
      ]),
      page("P10090-01", "2026-12", part("P10090-01"), [
        "产品页没有写发布日期。导语写 InAs photovoltaic detector。页面标题和 og:title 写成 InAs photovoltaic detector P10090-01，型号和竖线之间有一个空格。keywords 写 InAs photovoltaic detectors。这一页没有 name=\"description\"。og:description 是空标签，没有 content。型号区 class 含 Type--Migration。二级标题和 P10090-01CN 相同。二级标题下面是一个只含不换行空格的 p，然后是正文。型号句写 P10090-01 is a non-cooled InAs photovoltaic detector.，前面没有 The。特性四条和 P10090-01CN 相同。下载标 Datasheet 802 KB/PDF。aria-label 写 InAs photovoltaic detector P10090-01。主图 src 写成 k_p10090-01_pp_xx.jpg.thumb.252.252.jpg。主图没有 alt。没有图注。锚点和 P10090-01CN 相同。相关产品只列出 Amplifier for infrared detector C4159-07。一级标题写 P10090-01。",
        "规格表元件数 1。感光面 φ1 mm。封装 Metal。封装类别 TO-5。冷却 Non-cooled。峰值波长典型 3.35 μm。截止波长典型 3.65 μm。光灵敏度典型 1 A/W。探测率典型 4.5 × 10<sup>9</sup> cm・Hz<sup>1/2</sup>/W。上升时间典型 0.7 μs。测量条件写 Typ., unless otherwise noted。光谱图仍是 KIRDB0356.svg，coreimg 时间戳 1792561733975。外形图 data-asset 写成 KIRDA0263.svg，coreimg 文件名写成 kirda0263.svg，时间戳 1787188311102。外形图没有 alt。相关文档没有表面贴装注意事项。其余五份和 P10090-01CN 相同。",
        "索引这一行是第 3 行，newState 是 false。productName 和 productExp 与第 1 行相同。thumbAlt 是 null。缩略图文件名是 k_p10090-01_pp_xx.jpg。typeNameSort 写成 P10090-0001。封装的值写成 Metal，显示写成 Metal。封装类别没有出现在这一行的显示列里。冷却 Non-cooled。截止波长 3.65 μm。峰值 3.35 μm。光灵敏度 1 A/W。探测率 4.5 × 10<sup>9</sup>。上升时间 0.7 μs。手册标 802 KB。",
        "手册结构表 P10090-01 没有 NEW。窗材料 Sapphire。封装写成 TO-5。冷却 Non-cooled。电特性与 P10090-01CN 同一行：芯片温度 25 °C，峰值 3.35 µm，截止 3.65 µm，光灵敏度 1.0 A/W，分流电阻最小 40 Ω、典型 70 Ω，探测率典型 4.5 × 10^9，上升时间 0.70 µs。外形图号 KIRDA0263EB。图上写 ϕ9.3 ± 0.3、ϕ8.1 ± 0.1、ϕ5.5 ± 0.1、Photosensitive area ϕ1.0、ϕ5.1 ± 0.2。手册应用和日期与 P10090-01CN 相同。没有写 TOF。这一只也是单点探测器，不放在光谱探测下面。",
      ]),
      page("P10090-11", "2026-12", part("P10090-11"), [
        "产品页没有写发布日期。导语写 InAs photovoltaic detector。页面标题和 og:title 写成 InAs photovoltaic detector P10090-11，型号和竖线之间有一个空格。keywords 写 InAs photovoltaic detectors。这一页没有 name=\"description\"。og:description 是空标签，没有 content。型号区 class 含 Type--Migration。二级标题和另外三只相同。二级标题下面是一个只含不换行空格的 p，然后是正文。型号句写 The P10090-11 is a one-stage TE-cooled InAs photovoltaic detector.，这一句有 The。特性四条相同。下载标 Datasheet 802 KB/PDF。aria-label 写 InAs photovoltaic detector P10090-11。主图 src 写成 k_p10090-11_-12_pp_xx.jpg.thumb.252.252.jpg。主图没有 alt。没有图注。相关产品列出 Heatsink for TE-cooled detector A3179-01、Temperature controller C1103-04 和 Amplifier for infrared detector C4159-06。这三只是配件，不放进这一页。一级标题写 P10090-11。",
        "规格表元件数 1。感光面 φ1 mm。封装 Metal。封装类别 TO-8。冷却 One-stage TE-cooled。峰值波长典型 3.3 μm。截止波长典型 3.55 μm。光灵敏度典型 1.2 A/W。探测率典型 1.6 × 10<sup>10</sup> cm・Hz<sup>1/2</sup>/W。上升时间典型 0.45 μs。测量条件写 Typ., unless otherwise noted。光谱图仍是 KIRDB0356.svg，coreimg 时间戳 1792561733975。外形图 data-asset 写成 KIRDA0264.svg，coreimg 文件名写成 kirda0264.svg，时间戳 1787188312188。外形图没有 alt。相关文档和 P10090-01 相同，没有表面贴装注意事项。",
        "索引这一行是第 4 行，newState 是 false。thumbAlt 是 null。缩略图文件名是 k_p10090-11_-12_pp_xx.jpg。typeNameSort 写成 P10090-11，没有再补零。封装 Metal。冷却的值写成 One-stage，显示写成 One-stage TE-cooled。截止波长 3.55 μm。峰值 3.3 μm。光灵敏度 1.2 A/W。探测率 1.6 × 10<sup>10</sup>。上升时间 0.45 μs。手册标 802 KB。",
        "手册结构表窗材料 Sapphire。封装写成 TO-8。冷却 One-stage TE-cooled。热电制冷允许电流 1.5 A。热敏电阻功耗 0.2 mW。电特性芯片温度 -10 °C。峰值 3.30 µm，截止 3.55 µm。光灵敏度 1.2 A/W。分流电阻最小 250 Ω、典型 400 Ω。探测率最小 1.0 × 10^10、典型 1.6 × 10^10。噪声等效功率 5.3 × 10-12。上升时间 0.45 µs。产品页峰值写成 3.3 μm。手册写成 3.30 µm。热电制冷规格表一级允许电压最大 1.0 V。热敏电阻 8.1 到 9.9 kΩ，典型 9.0 kΩ，这里的 Ω 是 U+03A9。B 常数典型 3298 K。外形和 P10090-21 共用 KIRDA0264EB。图上写 ϕ15.3 ± 0.2、ϕ14 ± 0.2、ϕ10 ± 0.2。P10090-11 的 a 写成 4.5 ± 0.2。手册应用和日期与另外三只相同。没有写 TOF。这一只是单点探测器，不放在光谱探测下面。",
      ]),
      page("P10090-21", "2026-12", part("P10090-21"), [
        "产品页没有写发布日期。导语写 InAs photovoltaic detector。页面标题和 og:title 写成 InAs photovoltaic detector P10090-21，型号和竖线之间有一个空格。keywords 写 InAs photovoltaic detectors。这一页没有 name=\"description\"。og:description 是空标签，没有 content。型号区 class 含 Type--Migration。二级标题和另外三只相同。二级标题下面是一个只含不换行空格的 p，然后是正文。型号句写 P10090-21 is a two-stage TE-cooled InAs photovoltaic detector.，前面没有 The。型号句后面又是一个只含不换行空格的 p，然后才是特性。特性四条相同。下载标 Datasheet 802 KB/PDF。aria-label 写 InAs photovoltaic detector P10090-21。主图和 P10090-11 共用 k_p10090-11_-12_pp_xx.jpg.thumb.252.252.jpg。主图没有 alt。没有图注。相关产品和 P10090-11 相同：A3179-01、C1103-04 和 C4159-06。一级标题写 P10090-21。",
        "规格表元件数 1。感光面 φ1 mm。封装 Metal。封装类别 TO-8。冷却 Two-stage TE-cooled。峰值波长典型 3.25 μm。截止波长典型 3.45 μm。光灵敏度典型 1.2 A/W。探测率典型 3.2 × 10<sup>10</sup> cm・Hz<sup>1/2</sup>/W。上升时间典型 0.3 μs。测量条件写 Typ., unless otherwise noted。光谱图仍是 KIRDB0356.svg，coreimg 时间戳 1792561733975。外形图仍是 KIRDA0264.svg，coreimg 时间戳 1787188313406。外形图没有 alt。相关文档和 P10090-11 相同。",
        "索引这一行是第 5 行，也是最后一行，newState 是 false。thumbAlt 是 null。缩略图和 P10090-11 相同。typeNameSort 写成 P10090-21。封装 Metal。冷却的值写成 Two-stage，显示写成 Two-stage TE-cooled。截止波长 3.45 μm。峰值 3.25 μm。光灵敏度 1.2 A/W。探测率 3.2 × 10<sup>10</sup>。上升时间 0.3 μs。手册标 802 KB。",
        "手册结构表窗材料 Sapphire。封装写成 TO-8。冷却 Two-stage TE-cooled。热电制冷允许电流 1.0 A。电特性芯片温度 -30 °C。峰值 3.25 µm，截止 3.45 µm。光灵敏度 1.2 A/W。分流电阻最小 1000 Ω、典型 1300 Ω。探测率最小 2.0 × 10^10、典型 3.2 × 10^10。噪声等效功率 2.8 × 10-12。上升时间 0.30 µs。产品页上升时间写成 0.3 μs。热电制冷规格表两级允许电压最大 1.2 V。外形图上 P10090-21 的 a 写成 6.9 ± 0.2。手册应用写 Infrared spectrometer，对得上医疗与科学。没有写 TOF，也没有写飞行时间。这一只是单点中红外探测器，不是按波段成像，所以不放在光谱探测下面。P7163 是别的前缀，下一页再写。",
      ]),
    ],
  },
  {
    id: "p7163",
    date: "2026-12",
    companyId: "hamamatsu",
    category: "product",
    title: "P7163：滨松液氮制冷 InAs 光伏红外探测器",
    summary:
      "产品页没有写发布日期。手册仍是 p10090-01_etc_kird1099e.pdf。末页写 Cat. No. KIRD1099E16 和 Dec. 2026 DN，并写 Information described in this material is current as of December 2026，记为约 2026 年 12 月。索引 newState 是 false，是第 2 行。产品页写这是液氮制冷的 InAs 光伏探测器，感光面 φ1 mm，峰值 3 μm，截止 3.1 μm。",
    applications: ["scientific"],
    technologies: [],
    models: [
      page("P7163", "2026-12", part("P7163"), [
        "产品页没有写发布日期。导语写 InAs photovoltaic detector。页面标题和 og:title 写成 InAs photovoltaic detector P7163，型号和竖线之间有一个空格。keywords 写 InAs photovoltaic detectors。这一页没有 name=\"description\"。og:description 是空标签，没有 content。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Low noise and high reliability IR detectors (up to 3 μm band)。μ 是 U+03BC。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文。第一句写 InAs photovoltaic detectors have high sensitivity in the infrared region around 3 μm as with PbS photoconductive detectors, and also feature low noise, high speed and high reliability.。下一行写 The P7163 is a high-performance liquid nitrogen cooled InAs photovoltaic detector.。特性前面是 br，Features 是粗体，后面是 br。四条都紧挨连字符：Low noise、High detectivity、High reliability、Available in multi-element arrays (custom product)。下载标 Datasheet 802 KB/PDF。aria-label 写 InAs photovoltaic detector P7163。主图 src 写成 k_p7163_pp_xx.jpg.thumb.252.252.jpg。主图没有 alt。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents。unit 的 u 是小写。相关产品只列出 Amplifier for infrared detector C4159-05。C4159-05 是放大器，不是传感器，不放进这一页。一级标题写 P7163。这一页没有 New 标记。",
        "规格表元件数 1。感光面 φ1 mm，φ 是 U+03C6。封装 Metal dewar。封装类别 Side-on。冷却 Liquid nitrogen。峰值波长典型 3 μm。截止波长典型 3.1 μm。光灵敏度典型 1.3 A/W。探测率典型 6.0 × 10<sup>11</sup> cm・Hz<sup>1/2</sup>/W，× 是 U+00D7，中间的点是 U+30FB。上升时间典型 0.1 μs。测量条件写 Typ., unless otherwise noted。光谱图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_15_new_Product_graph_svg/KIRDB0356.svg。coreimg 文件名写成小写 kirdb0356.svg，时间戳 1792561733975。光谱图没有 alt。外形图题写 Dimensional outline (unit: mm)。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KIRDA0033.svg。coreimg 文件名写成小写 kirda0033.svg，时间戳 1787188310055。外形图没有 alt。相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。安全注意事项 Safety consideration / Opto-semiconductors 标 34 KB/PDF，文件名是 notice_safe_e.pdf。化合物注意事项 Precautions / Compound opto-semiconductors (photosensors, light emitters) 标 390 KB/PDF，文件名是 kxx-a12047-eng.pdf。选型指南 Selection guide / Infrared detectors 标 2.2 MB/PDF，文件名是 infrared_kird0001e.pdf。技术笔记 Technical note / Compound opto-semiconductor photosensors 标 3.1 MB/PDF，文件名是 compound_kird9004e.pdf。这一页没有表面贴装注意事项。",
        "索引一级标题写 InAs photovoltaic detectors。页面标题写 InAs photovoltaic detectors | Hamamatsu Photonics。说明写 High-speed, low-noise infrared detectors capable of detecting infrared light up to approximately 3.5 μm.。这一行是第 2 行，newState 是 false。productName 写 InAs photovoltaic detector。productExp 写 Low noise and high reliability IR detectors (up to 3 μm band)。thumbAlt 是 null。缩略图文件名是 k_p7163_pp_xx.jpg。typeNameSort 写成 P07163。感光面的值写成 φ1，显示才补上 mm。封装的值写成 Metal，显示写成 Metal dewar。冷却的值写成 Liquid，显示写成 Liquid nitrogen。截止波长 3.1 μm。峰值的值写成 3，显示写成 3 μm。光灵敏度 1.3 A/W。探测率的值写成 6.0 × 10<sup>11</sup>，后面有一个空格，显示写成 6.0 × 10<sup>11</sup>  cm・Hz<sup>1/2</sup>/W，上标后面有两个空格。上升时间 0.1 μs。手册标 802 KB。索引地址 " +
          index +
          "。P10090 四只是别的前缀，不放进这一页。",
        "手册 " +
          sheet +
          "。文件名是 p10090-01_etc_kird1099e.pdf。封面写 InAs photovoltaic detectors，再写 P10090 series, P7163。正文写 liquid nitrogen cooled type (P7163) that delivers high performance.。特性写 Low noise、High detectivity (D*)、High reliability、Available in multi-element arrays (custom product)。应用写 Gas analysis、Laser detection、Infrared spectrometer、Radiation thermometer。结构表 P7163 这一行窗材料是空的。封装写成 Metal dewar，后面标 *2。冷却写成 LN2。感光面写成 ϕ1，ϕ 是 U+03D5。热电制冷电流和热敏电阻功耗都是横线。反向电压 0.5 V。工作温度 -40 to +60 °C，贮存温度 -55 to +60 °C，° 是 U+00B0。最大入射光 0.6 W。注 *2 写 Liquid nitrogen retention time prior to shipment: 12 h。电特性表芯片温度 -196 °C。峰值 3.00 µm，截止 3.1 µm，µm 是 U+00B5。光灵敏度 1.3 A/W。分流电阻最小 1 × 10^5 Ω、典型 1 × 10^6 Ω，Ω 是 U+2126。探测率最小 3.5 × 10^11、典型 6.0 × 10^11。噪声等效功率 1.5 × 10-13 W/Hz1/2。上升时间 0.10 µs。产品页峰值写成 3 μm。手册写成 3.00 µm。产品页上升时间写成 0.1 μs。手册写成 0.10 µs。产品页冷却写成 Liquid nitrogen。手册写成 LN2。光谱图例写 P7163 (Tchip=-196 °C)。外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。P7163 图上写 LN2 fill port ϕ12.5 ± 0.5、ϕ51 ± 1、ϕ63.5 ± 1、ϕ28.5 ± 0.5、Pump-out pipe ϕ9.5、Photosensitive surface、172 ± 2、ϕ66.8 ± 1。图号 KIRDA0033EE。相关产品写放大器 C4159-05 用于 P7163。末页写 Information described in this material is current as of December 2026。目录号写 Cat. No. KIRD1099E16。日期写 Dec. 2026 DN。并写 Created in Japan。记为约 2026 年 12 月。产品页截止、光灵敏度和探测率对得上手册。手册应用写 Infrared spectrometer，对得上医疗与科学。Gas analysis、Laser detection 和 Radiation thermometer 对不上本站的应用标签。没有写 TOF，也没有写飞行时间。这一只是单点中红外探测器，不是按波段成像，所以不放在光谱探测下面。",
      ]),
    ],
  },
];
