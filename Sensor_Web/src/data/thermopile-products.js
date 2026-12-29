const page = (name, date, url, points, linkLabel = "打开产品页") => ({
  name,
  date,
  url,
  linkLabel,
  points,
});

const part = (name) =>
  `https://www.hamamatsu.com/us/en/product/optical-sensors/infrared-detector/thermopile-detector/${name}.html`;

const sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/t11361-01_kird1125e.pdf";

const index =
  "https://www.hamamatsu.com/us/en/product/optical-sensors/infrared-detector/thermopile-detector.html";

export const thermopileProducts = [
  {
    id: "t11361",
    date: "2021-07",
    companyId: "hamamatsu",
    category: "product",
    title: "T11361：滨松热电堆红外探测器",
    summary:
      "产品页没有写发布日期。手册文件名是 t11361-01_kird1125e.pdf。末页写 Cat. No. KIRD1125E05 和 July. 2021 DN，并写 Information described in this material is current as of July 2021，记为约 2021 年 7 月。索引 newState 是 false，是第 1 行。封装 TO-18，元件数 1，感光面 1.2 x 1.2 mm，光谱响应 3 to 5 μm，光灵敏度 50 V/W。产品页主图文件名是 k_t11262-01_pp_xx.jpg。",
    applications: [],
    technologies: [],
    models: [
      page("T11361-01", "2021-07", part("T11361-01"), [
        "产品页没有写发布日期。导语写 Thermopile detector。页面标题和 og:title 写成 Thermopile (single element type) T11361-01，型号和竖线之间有一个空格。keywords 写了两次 Thermopile detectors，中间是逗号。这一页有 name=\"description\"，内容和 og:description 相同。说明把 ideal for measuring 写成 ideal formeasuring，把 a window having 写成 a windowhaving，把 The T11361-01 写成 TheT11361-01，把 various types 写成 various type，把 band-pass filter (custom 写成 band-pass filter(custom，中间都没有空格。说明还写 ■Features，后面用 ・ 列出 High sensitivity in 3 to 5 μm spectral band、TO-18 package、High sensitivity、High-speed response、Built-in thermistor、Low cost。正文没有写 High-speed response，也没有写 Low cost。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：High-sensitivity, for gas density measurement, built-in thermistor。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文。正文和手册相同：The T11361-01 is a thermopile detector equipped with an internal thermistor for compensating for output variations caused by changes in the ambient temperature.。下一句写 It uses a TO-18 package with a window having high transmittance in the 3 to 5 μm spectral band.，μ 是 U+03BC。末句写 By attaching an external band-pass filter to the thermopile detector, it can be applied to various types of gas density measurements.。正文后面又是一个只含不换行空格的 p，然后才是特性。特性单独成段，Features 是粗体，后面是 br，这一段在 br 之后结束。下一段才是四条特性，都是连字符后面有一个空格：Spectral response: 3 to 5 μm、TO-18 package、High sensitivity、Built-in thermistor。下载标 Datasheet 395 KB/PDF。面包屑 aria-label 写 Thermopile (single element type) T11361-01。主图 src 写成 k_t11262-01_pp_xx.jpg.thumb.252.252.jpg，文件名是 T11262-01，不是 T11361-01。主图没有 alt。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents。unit 的 u 是小写。光谱图上方的二级标题写成 Spectral transmittance characteristics of window material (typical example)。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。一级标题写 T11361-01。这一页没有 State--New。",
        "规格表封装 TO-18。感光面写成 1.2 x 1.2 mm，乘号是小写字母 x。光谱响应范围 3 to 5 μm。光灵敏度典型 50 V/W。噪声等效功率典型 0.9 nW/Hz<sup>1/2</sup>。探测率典型 1.3 x 10<sup>8</sup> cm・Hz<sup>1/2</sup>/W，这里的乘号也是小写字母 x，中间的点是 U+30FB。上升时间典型 20 ms，最大 30 ms。元件电阻温度系数典型 ±0.1 %/℃，± 是 U+00B1，℃ 是 U+2103。视场写成 Field of View (typ.)，View 的 V 是大写，典型 90 degree，degree 是单数。规格表没有元件电阻、噪声电压、热敏电阻电阻和测量条件。光谱图题写 Spectral transmittance characteristics of window material (typical example)。光谱图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_15_new_Product_graph_svg/KIRDB0608EB.svg。coreimg 文件名写成小写 kirdb0608eb.svg，时间戳 1635494722219。光谱图没有 alt。外形图题写 Dimensional outline (unit: mm)。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KIRDA0276EB.svg。coreimg 文件名写成小写 kirda0276eb.svg，时间戳 1635494702167。外形图没有 alt。相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。金属陶瓷塑料注意事项 Precautions / Metal, Ceramic, Plastic products 标 290 KB/PDF，文件名是 kxx-a12028-eng.pdf。选型指南 Selection guide / Infrared detectors 标 2.2 MB/PDF，文件名是 infrared_kird0001e.pdf。技术笔记 Technical note / Thermopile detectors 标 381 KB/PDF，文件名是 thermopile_kird9005e.pdf。这一页没有列出安全注意事项，也没有列出化合物注意事项。",
        "索引一级标题写 Thermopile detectors。页面标题写 Thermopile detectors | Hamamatsu Photonics。说明写 Low-cost sensors that generate thermoelectromotive force in proportion to the energy level of incident infrared light. Concentration of various types of gases can be measured by attaching a band-pass filter to thermopile detectors.。这一行是第 1 行，newState 是 false。productName 写 Thermopile detector。productExp 写 High-sensitivity, for gas density measurement, built-in thermistor。thumbAlt 是 null。缩略图文件名是 k_t11262-01_pp_xx.jpg，和产品页主图相同。typeNameSort 写成 T11361-01。封装 TO-18。元件数 1。感光面的值写成 1.2 x 1.2，显示写成 1.2 x 1.2 mm，乘号是小写字母 x。光谱响应的值写成 3 to 5，显示写成 3 to 5 μm。光灵敏度 50 V/W。手册标 395 KB。索引地址 " +
          index +
          "。联系地址末尾没有 .html。同一索引还有 T11722 和 T15770，前缀不同，不放进这一页。这一索引一共 4 行。",
        "手册 " +
          sheet +
          "。文件名是 t11361-01_kird1125e.pdf。pdf 信息里没有 Title。Author 没有写。封面写 Thermopile detector，再写 T11361-01。副题写成两行：High-sensitivity thermopile detectors with thermistor，detectors 是复数，下一行写 For gas density measurements，measurements 是复数。产品页二级标题写成 High-sensitivity, for gas density measurement, built-in thermistor。正文和产品页相同。特性写 Spectral response: 3 to 5 µm，这里的 µm 是 U+00B5，并写 TO-18 package、High sensitivity、Built-in thermistor。应用写 Gas density measurement, etc.。结构表感光面 1.2 × 1.2，乘号是 U+00D7。产品页和索引写成 1.2 x 1.2。封装 TO-18。窗材料写成 AR coating Si with 3 to 5 μm high-transmittance，这里的 μm 是 U+03BC。工作温度 -30 to +85 °C，贮存温度 -40 to +100 °C，° 是 U+00B0。热敏电阻功耗 0.2 mW。注 *1 写 No dew condensation.，句末有句点。电特性表头写 Ta=25 °C。光谱响应 3 to 5 µm。光灵敏度最小 40、典型 50、最大 60 V/W，条件 1 Hz, 500 K，注 *2 写 Without filter。元件电阻最小 100、典型 125、最大 150 kΩ，Ω 是 U+2126。噪声电压典型 45、最大 50 nV/Hz1/2，条件 Johnson noise。噪声等效功率典型 0.9、最大 1.3 nW/Hz1/2。探测率最小 0.9 × 10^8、典型 1.3 × 10^8，单位写成 cm∙Hz1/2/W，中间的点是 U+2219。产品页探测率写成 1.3 x 10<sup>8</sup>。上升时间典型 20、最大 30 ms，条件 0 to 63%。元件电阻温度系数典型 ±0.1 %/°C。视场典型 90 degrees，条件 Photosensitivity 50%。热敏电阻电阻最小 9、典型 10、最大 11 kΩ。窗材料透过率图题写 Spectral transmittance of window material (typical example)，图号 KIRDB0608EB，另一张图号 KIRDB0609EB。产品页资源名是 KIRDB0608EB.svg。指向性图题写 Directivity (T11262-01,T11361-01)，条件 Typ. Ta=25 °C，图号 KIRDB0451EA。热敏电阻温度特性图号 KIRDB0712EA。产品页没有这两张图。外形图题写 Dimensional outline (unit: mm)。图上写 5.4 ± 0.2、4.6 ± 0.2、Light input window、Photosensitive area 1.2 × 1.2、Si with AR coating、2.8 ± 0.2、Photosensitive surface、1.3 ± 0.2、13 ± 0.5、Lead、(4 ×) ɸ0.44 ± 0.05、ɸ2.54 ± 0.2、Thermistor、Thermopile (+)、Thermopile (-)、Case。ɸ 是 U+0278，± 是 U+00B1。图号 KIRDA0280EA。产品页资源名是 KIRDA0276EB.svg，图号不同。焊接写 Solder temperature: 260 ℃ max. (10 s or less, once)，℃ 是 U+2103，并写 Solder the leads at a point at least 1 mm away from the package body.。注意事项写温度骤变和强光，并写 incident light ϕ500 μm and 40 mW。手册注意事项列出 Disclaimer 和 Metal, ceramic, plastic package products。产品页写成 Precautions / Metal, Ceramic, Plastic products。手册技术信息写 Thermopile detectors / Technical note。产品页写成 Technical note / Thermopile detectors。末页写 Information described in this material is current as of July 2021。目录号写 Cat. No. KIRD1125E05 July. 2021 DN，July 后面有句点。并列出 Hamamatsu Photonics K.K. 和各地联系方式。记为约 2021 年 7 月。产品页光谱响应、光灵敏度、噪声等效功率、探测率、上升时间和视场对得上手册典型值。手册应用写 Gas density measurement，对不上本站的应用标签。没有写 TOF，也没有写飞行时间。这一只是单点热电堆，光谱图是窗材料透过率，不是按波段成像，所以不放在光谱探测下面。",
      ]),
    ],
  },
];
