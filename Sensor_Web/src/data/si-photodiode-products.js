const page = (name, date, url, points) => ({
  name,
  date,
  url,
  linkLabel: "打开产品页",
  points,
});

const part = (name) =>
  `https://www.hamamatsu.com/us/en/product/optical-sensors/photodiodes/si-photodiodes/${name}.html`;

const index =
  "https://www.hamamatsu.com/us/en/product/optical-sensors/photodiodes/si-photodiodes.html";

const indexIntro =
  "索引一级标题写 Si photodiodes，前后没有空格。说明写 Silicon photodiodes with high sensitivity and low dark current, as well as silicon PIN photodiodes suitable for high-speed applications。共 183 行。产品名是 97 行 Si photodiode、80 行 Si PIN photodiode、5 行 Si photodiode with preamp、1 行 Si photodiode array。newState 为 true 的只有 S15152、S15173 和 S16495。列设置里 Data sheet 的值是 Data sheet，表头写成 Data，下一行 Sheet。ProductName 的值是 ProductName，表头写成 Product，下一行 Name。感光面积、光谱范围、光灵敏度、暗电流、上升时间、截止频率、终端电容和噪声等效功率的值不带单位，显示才补上。";

const sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s15152_kpin1099e.pdf";

const guideUrl =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/si_pd_kspd0001e.pdf";

const guide =
  `选型指南 ${guideUrl}，产品页标 6.9 MB/PDF。目录号 KSPD0001E23，页脚写 Sep. 2025 DN，并写 Information described in this material is current as of September 2025，记为约 2025 年 9 月。`;

const docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，注意事项 Precautions / Surface mount type products 标 407 KB/PDF。选型指南标 6.9 MB/PDF，技术笔记 Technical note / Si photodiodes 标 2.8 MB/PDF。产品页的 og:description 是空的。";

const placePin =
  "手册应用写 FSO、Laser radars、Power meters 和 Barcode readers。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const placeFilter =
  "手册应用写 UVB monitor, etc.。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。带通滤光片做的是单色光度，不是按波段成像，所以不放在技术下面。";

const s1223Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s1223_series_kpin1050e.pdf";

const s1223Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，金属、陶瓷和塑料产品注意事项 Precautions / Metal, Ceramic, Plastic products 标 290 KB/PDF。选型指南 Selection guide / Si photodiodes 标 6.9 MB/PDF，技术笔记 Technical note / Si photodiodes 标 2.8 MB/PDF。";

const placeS1223 =
  "手册应用写 Optical measurement equipment 和 Analytical equipment, etc.。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s1226Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s1226_series_kspd1034e.pdf";

const s1226Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，金属、陶瓷和塑料产品注意事项 Precautions / Metal, Ceramic, Plastic products 标 290 KB/PDF。选型指南 Selection guide / Si photodiodes 标 6.9 MB/PDF，技术笔记 Technical note / Si photodiodes 标 2.8 MB/PDF。";

const placeS1226 =
  "手册应用写 Analytical equipment 和 Optical measurement equipment, etc.。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s1336Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s1336_series_kspd1022e.pdf";

const s1336Page =
  "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 都写 Features- High sensitivity in UV range- Low capacitance- High reliability。Features 和连字符之间没有空格，连字符后面是一个空格。二级标题写在 span class=\"Txt__Limit\" 里，是一行：UV to near IR for precision photometry。二级标题下面是一个只含不换行空格的 p，U+00A0。没有正文段。特性三条写在同一个 p 里，Features 是粗体，后面是 br。每条另起一行，行首是连字符，后面是一个普通空格：High sensitivity in UV range、Low capacitance、High reliability。产品页没有写应用栏。下载标 784 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。主图 alt 写 Si photodiode product photo。相关产品轮播按 S1336-18BK、S1336-18BQ、S1336-44BK、S1336-44BQ、S1336-5BK、S1336-5BQ、S1336-8BK、S1336-8BQ 排，跳过当前型号。主图文件名都带 S1226。S1226 是别的前缀，已经单独成页，没有放进这一页。";

const s1336Measure =
  "规格表没有类型，没有截止频率，没有窗材料，也没有上升时间的测量条件。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Photosensitivity: λ=960 nm，Dark current: V<sub>R</sub>=10 mV，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，unless otherwise noted。λ 是 U+03BB。";

const s1336SheetLead =
  `手册 ${s1336Sheet}。文件名是 s1336_series_kspd1022e.pdf。目录号 KSPD1022E09。pdf 信息里的 Title 是 Si photodiodes S1336 series。封面可见文本先写 Si photodiodes，再写 S1336 series。副题是一行：UV to near IR for precision photometry。正文写 These Si photodiodes have sensitivity in the UV to near IR range. They are suitable for low-light-level detection in analysis and the like.。特性没有连字符：High sensitivity in UV range、Low capacitance、High reliability。应用写 Analytical instruments 和 Optical measurement equipment。产品页没有应用栏。绝对最大反向电压 5 V，数字 5 印在 TO-5 那一带，八只共用。窗材料注写 K=borosilicate glass, Q=quartz glass，borosilicate 的 b 是小写。注 *2 的 No 被拆开，N 后面是 U+0007，再写 o dew condensation。注 *3 写 Refer to “Precautions against UV light exposure.”，引号是弯引号。Note 的 Exceeding 前面是 U+0007。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)，° 是 U+00B0。峰值 960 nm、λp 光灵敏度 0.5 A/W、He-Ne 633 nm 光灵敏度 0.33 A/W、暗电流温度系数 1.15 times/°C，这四项印在 S1336-5BK 和 S1336-44BQ 中间，八只共用。200 nm 这一列石英窗最小 0.10 A/W、典型 0.12 A/W，硼硅玻璃是横线。暗电流条件 VR=10 mV，表里没有典型值。上升时间条件 VR=0 V, RL=1 kΩ，Ω 是 U+2126。表头单位写成 µs，µ 是 U+00B5。产品页上升时间用的 μ 是 U+03BC，测量条件没有写上升时间。终端电容条件 VR=0 V, f=10 kHz。分流电阻条件 VR=10 mV，单位 GΩ。短路电流条件 100 lx。噪声等效功率文本层在 × 两边有空格，指数另起一个词，没有写成上标。产品页 × 两边没有空格，指数写成上标。光谱图号 KSPDB0098EA，曲线标 S1336-BQ 和 S1336-BK，条件文本层写成 (Typ. Ta =25 °C)，等号两边有空格。温度特性图号 KSPDB0053EB。暗电流对反向电压图号 KSPDB0100EA，条件 (Typ. Ta=25 °C)，曲线标 S1336-8BQ/BK、S1336-18BQ/BK、S1336-44BQ/BK 和 S1336-5BQ/BK。同一页文本层还把 KSPDB0098EA 印进暗电流图一带。产品页只放了光谱 svg 和外形图。第 3 页有一行写 Dimensional outlines (unit: mm)，outlines 是复数。各只图题用单数 outline。各外形图引线写成 0.45。末页写 Information described in this material is current as of July 2023。最后一行写 Cat. No. KSPD1022E09 Jul. 2023 DN。末页没有写 Created in Japan，改印销售地址。紫外注意事项两条都以 ∙ 开头，第一个字母和后面的字母之间是 U+0007。记为约 2023 年 7 月。`;

const s1336Guide =
  `${guide}第 7 页标题写 Si photodiodes for precision photometry，小标题写 For UV to near IR range。说明写 They are suitable for low-light-level detection in analysis and the like.。λ=960 nm 的 0.5 印在 S1336-5BK 和 S1336-44BQ 中间，八只共用。封装 TO-5 也印在这一带，S1336-5 和 S1336-44 共用。页脚页码写 7 / 46。光谱图号 KSPDB0262EF，图题方括号写 S1336-BQ, S1337-BQ，方括号内侧各有两个 U+2005。另一张图号 KSPDB0309EA，图题方括号写 S1336-BK, S1337-BR。图注里一张写 (Typ. Ta=25 ˚C)，˚ 是 U+02DA，另一处写 (Typ. Ta=25 °C)，° 是 U+00B0。手册图号是 KSPDB0098EA。星号写 Refer to “Precautions against UV light exposure (P.45).”。同一页还有 S1337，是别的前缀，没有放进这一页。`;

const placeS1336 =
  "手册应用写 Analytical instruments 和 Optical measurement equipment。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s1337Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s1337_series_kspd1032e.pdf";

const s1337Page =
  "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。二级标题写在 span class=\"Txt__Limit\" 里，是一行：For UV to IR, precision photometry。二级标题下面是一个只含不换行空格的 p，U+00A0。没有正文段。特性写在同一个 p 里，Features 是粗体，后面是 br。每条另起一行，行首是连字符，后面是一个普通空格。产品页没有写应用栏。下载标 239 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。主图 alt 写 Si photodiode product photo。相关产品轮播按 S1337-1010BQ、S1337-1010BR、S1337-16BQ、S1337-16BR、S1337-21、S1337-33BQ、S1337-33BR、S1337-66BQ、S1337-66BR 排，跳过当前型号。";

const s1337Measure =
  "规格表没有类型，没有截止频率，没有窗材料，也没有上升时间的测量条件。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Photosensitivity: λ=960 nm，Dark current: V<sub>R</sub>=10 mV，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，unless otherwise noted。λ 是 U+03BB。";

const s1337SheetLead =
  `手册 ${s1337Sheet}。文件名是 s1337_series_kspd1032e.pdf。目录号 KSPD1032E07。pdf 信息里的 Title 是 Si photodiode S1337 series，photodiode 是单数。封面可见文本先写 Si photodiodes，再写 S1337 series。副题是一行：For UV to IR, precision photometry。正文写 These Si photodiodes have sensitivity in the UV to near IR range. They are suitable for low-light-level detection in analysis and the like.。特性没有连字符：High UV sensitivity: QE 75% (λ=200 nm)、Low capacitance。百分号前面有空格。应用写 Analytical equipment 和 Optical measurement equipment。产品页没有应用栏。窗材料注没有单独的 K 和 Q 对照。石英窗和 S1337-21 的型号后面标 *，树脂灌封不标。注 * 写 Refer to “Precautions against UV light exposure.”，引号是弯引号。Note 写成 Note:  Exceeding，冒号后面是两个普通空格，没有 U+0007。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)，° 是 U+00B0。暗电流温度系数的表头把 coefficient 拆开，coef 后面是 ﬁ，ﬁ 是 U+FB01，再空一格写 cient。峰值 960 nm 和暗电流温度系数 1.15 times/°C 印在九只中间，九只共用。λp 光灵敏度石英窗是 0.5 A/W，树脂灌封是 0.62 A/W，S1337-21 是 0.52 A/W。200 nm 这一列石英窗和 S1337-21 最小 0.10 A/W，石英窗典型 0.12 A/W，S1337-21 典型 0.13 A/W，树脂灌封是横线。He-Ne 633 nm 石英窗是 0.33 A/W，树脂灌封是 0.4 A/W，S1337-21 是 0.34 A/W。GaAs LED 930 nm 石英窗是 0.5 A/W，树脂灌封是 0.6 A/W，S1337-21 是 0.51 A/W。暗电流条件 VR=10 mV，表里没有典型值。上升时间条件 VR=0 V, RL=1 kΩ，Ω 是 U+03A9。表头单位写成 μs，μ 是 U+03BC，和产品页相同。产品页测量条件没有写上升时间。终端电容条件 VR=0 V, f=10 kHz。分流电阻条件 VR=10 mV，单位 GΩ，Ω 仍是 U+03A9。短路电流条件 100 lx。噪声等效功率文本层在 × 两边有空格，指数没有写成上标。产品页 × 两边没有空格，指数写成上标。光谱图一边图题写 S1337BQ series, S1337-21，BQ 前面没有连字符，图号 KSPDB0102ED。另一边写 S1337-BR series，图号 KSPDB0306EA。两张图的条件都写 (Typ. Ta=25 °C)。温度特性图号 KSPDB0053EB，条件 (Typ. )，Typ 和右括号之间有空格。暗电流对反向电压图号 KSPDB0104EC，条件 (Typ. Ta=25 °C)，曲线标 S1337-1010BQ/BR、S1337-66BQ/BR、S1337-21、S1337-33BQ/BR 和 S1337-16BQ/BR。第 3 页外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。第 4 页和第 5 页文本层没有这句图题。产品页外形标题用单数 outline。树脂灌封图上写 The resin potting may extend a maximum of 0.1 mm above the upper surface of the package.。末页写 Information described in this material is current as of October, 2015，October 后面有逗号。最后一行写 Cat. No. KSPD1032E07  Oct. 2015 DN，Oct 前面有两个空格。末页没有写 Created in Japan，改印销售地址。紫外注意事项在第 5 页，两条都以 ∙ 开头，∙ 是 U+2219，后面是两个普通空格。记为约 2015 年 10 月。`;

const s1337GuideEight =
  `${guide}第 7 页列出前八只，没有 S1337-21。小标题仍写 For UV to near IR range。λ=200 nm 石英窗写 0.12，没有印手册里的最小 0.10，树脂灌封是横线。λ=960 nm 石英窗写 0.5，树脂灌封写 0.62，写在各自那一行，不是九只共用一个数。封装 Ceramic 印在八只中间。页脚页码写 7 / 46。光谱图号 KSPDB0262EF 的图题方括号写 S1336-BQ, S1337-BQ，另一张 KSPDB0309EA 的图题方括号写 S1336-BK, S1337-BR。手册图号是 KSPDB0102ED 和 KSPDB0306EA。星号写 Refer to “Precautions against UV light exposure (P.45).”。`;

const placeS1337 =
  "手册应用写 Analytical equipment 和 Optical measurement equipment。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s1787Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s1787_series_kspd1038e.pdf";

const s1787Page =
  "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Plastic package photodiode with low dark current。二级标题下面先是一个只含不换行空格的 p，U+00A0，然后是正文段。特性写在同一个 p 里，Features 是粗体，前面是 br，后面也是 br。只有一条，行首是连字符，后面是一个普通空格。产品页没有写应用栏。下载标 467 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。主图 alt 写 Si photodiode product photo。";

const s1787Measure =
  "规格表没有类型，没有截止频率，没有窗材料，没有噪声等效功率，也没有上升时间的测量条件。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Photosensitivity: λ=λp，Dark current: V<sub>R</sub>=1V，1 和 V 之间没有空格，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，unless otherwise noted。λ 是 U+03BB。";

const s1787SheetLead =
  `手册 ${s1787Sheet}。文件名是 s1787_series_kspd1038e.pdf。目录号 KSPD1038E03。pdf 信息里的 Title 是 Si photodiode S1787 series，photodiode 是单数。封面可见文本先写 Si photodiode，再写 S1787 series。副题是一行：Plastic package photodiode with low dark current。正文写 The S1787 series is a family of plastic package photodiodes that offer low dark current. Plastic package used is light-impervious, so no stray light can reach the active area from the side or backside. This allows reliable optical measurements in the visible to near infrared range, over a wide dynamic range from low light levels to high light levels.。light-impervious 在行末拆开，写成 light-imper- 再接 vious。产品页把 active area 写成 photosensitive area。特性没有连字符，按型号分写：S1787-04 写 For visible range，S1787-08 写 For visible to IR range，S1787-12 写 For visible to near IR range。应用写 Exposure meter、Illuminometer、Camera auto exposure、Stroboscope light control、Copier、Display light control、Optical switch, etc.。产品页没有应用栏。结构表没有封装列。窗材料表头写 Window material*，星号在表头。注写 Window material R: resin coating, V: visual-compensation filter, I: infrared-cutting filter。感光面积 2.4 × 2.8 mm、有效感光面积 6.6、反向电压 10 V、工作温度 -10 to +60 °C、贮存温度 -20 to +70 °C，这几项印在三只中间，° 是 U+00B0。三只窗材料分别写 V、R、I。Note 的 Exceeding 前面是 U+0007。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。光谱范围、峰值、λp 光灵敏度、GaP LED 560 nm、He-Ne laser 633 nm 和短路电流写在各自那一行。S1787-04 的红外灵敏度比是 10，短路电流温度系数是 -0.01。S1787-08 和 S1787-12 的红外灵敏度比是横线，短路电流温度系数 0.1，印在这两只中间。暗电流条件 VR=1 V，1 和 V 之间有空格。暗电流 10 pA、上升时间 2.5 µs、终端电容 700 pF、分流电阻最小 10 GΩ、典型 100 GΩ，印在 S1787-04 和 S1787-08 中间。µ 是 U+00B5，Ω 是 U+2126。上升时间条件 VR=0 V, RL=1 kΩ。终端电容条件 VR=0 V, f=10 kHz。分流电阻条件 VR=10 mV。暗电流温度系数 1.12 times/°C 只印在 S1787-08 这一行。S1787-12 这一行暗电流最大 20 pA，上升时间 0.5 µs，终端电容 200 pF，分流电阻最小 1 GΩ、典型 10 GΩ。产品页上升时间用的 μ 是 U+03BC，暗电流条件写成 VR=1V，1 和 V 之间没有空格。光谱图号 KSPDB0124EB，曲线标 S1787-08、S1787-12 和 S1787-04，条件 (Typ. Ta=25 °C)。上升时间对负载电阻图号 KSPDB0125EB。暗电流对反向电压图号 KSPDB0126EB。分流电阻温度特性图号 KSPDB0127EB。短路电流线性图号 KSPDB0128EB，图题写 “A” light source fully illuminated，引号是弯引号。产品页只放了光谱 svg 和外形图。外形图题写 Dimensional outline (unit: mm)，outline 是单数。图上感光面写 Active area 2.8 × 2.4，另写 Photosensitive surface。图号 KSPDA0056EB。公差写 Tolerance unless otherwise noted: ±0.15，± 是 U+00B1。焊接条件写 Solder temperature 260 °C max. (once, less than 5 s)，备注写 at least 1 mm away from lead roots。相关信息里注意事项写 Disclaimer 和 Metal, ceramic, plastic package products，技术笔记写 Si photodiode，photodiode 是单数。末页写 Information described in this material is current as of May 2022。最后一行写 Cat. No. KSPD1038E03 May 2022 DN。末页没有写 Created in Japan，改印销售地址。记为约 2022 年 5 月。`;

const placeS1787 =
  "手册应用写 Exposure meter、Illuminometer、Camera auto exposure、Stroboscope light control、Copier、Display light control 和 Optical switch, etc.。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s2281Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s2281_series_kspd1044e.pdf";

const s2281Page =
  "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Si photodiode with BNC connector。二级标题下面先是一个只含不换行空格的 p，U+00A0，然后是正文段。特性三条写在同一个 p 里，Features 是粗体，后面是 br。每条另起一行，行首是连字符，后面是一个普通空格：Metal package with BNC connector、High sensitivity、High reliability。产品页没有写应用栏。下载标 399 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。主图 alt 写 Si photodiode product photo。图注写 Si photodiode 再加型号。";

const s2281Measure =
  "规格表没有类型，没有截止频率，没有窗材料，也没有上升时间的测量条件。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Photosensitivity: λ=960 nm，Dark current: V<sub>R</sub>=10 mV，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，Noise equivalent power: V<sub>R</sub>=0 V, λ=λp，unless otherwise noted。λ 是 U+03BB。三只产品页的光灵敏度条件都写成 λ=960 nm。";

const s2281SheetLead =
  `手册 ${s2281Sheet}。文件名是 s2281_series_kspd1044e.pdf。目录号 KSPD1044E06。pdf 信息里的 Title 是 Si photodiodes S2281 series，photodiodes 是复数。封面可见文本先写 Si photodiodes，再写 S2281 series。副题是一行：Si photodiodes with BNC connector。产品页二级标题把 photodiodes 写成 photodiode。正文写 The S2281 series is a Si photodiode sealed in a metal package with a BNC connector. This configuration allows easy connection to Hamamatsu C9329-01 photosensor amplifier (The S2281-01 has a large terminal capacitance which may cause a gain peaking to occur when the C9329-01 is used with the gain set to the “M” range.). Two different spectral response characteristics are provided and the large photosensitive area makes the S2281 series well suited for optical power meters. Hamamatsu also provides the E2573 BNC-BNC coaxial cable (length: 1 m) as an option.。connection 在行末拆开，写成 connec- 再接 tion。characteristics 写成 characteris- 再接 tics。引号是弯引号，“ 是 U+201C，” 是 U+201D。产品页正文把 C9329-01 写成 C9329 的是 name 和 og 的 description，可见正文写的是 C9329-01。特性没有连字符：Metal package with BNC connector、High sensitivity、High reliability。应用写 Analytical instruments 和 Optical measurement equipment。产品页没有应用栏。结构表感光面积尺寸用 ϕ，ϕ 是 U+03D5。窗材料三只都写 Quartz glass。封装写成 Metal package with BNC connector，三只共用，单位栏是横线。绝对最大反向电压 5 V，三只共用。工作温度 -10 to +60 °C，贮存温度 -20 to +70 °C，° 是 U+00B0。注 * 的 N 单独落在星号那一行，下一行 o 前面是 U+0007，接 dew condensation。Note 的 Exceeding 前面是 U+0007。电特性表头写 Electrical and optical characteristics (Ta=25 °C, unless otherwise noted)，没有 Typ.。200 nm 光灵敏度三只都是最小 0.10 A/W、典型 0.12 A/W。λp 光灵敏度 S2281 和 S2281-04 是 0.5 A/W，S2281-01 是 0.36 A/W。短路电流条件 100 lx，单位 µA，µ 是 U+00B5。暗电流条件 VR=10 mV。分流电阻条件 VR=10 mV，单位 MΩ，Ω 是 U+2126。上升时间条件 VR=0 V, RL=1 kΩ，Ω 是 U+03A9，单位 µs。终端电容条件 VR=0 V, f=10 kHz。噪声等效功率条件 VR=0 V, λ=λp，文本层在 × 两边有空格，× 是 U+00D7，指数没有写成上标。产品页 × 两边没有空格，指数写成上标，上升时间用的 μ 是 U+03BC。光谱图号 KSPDB0090EA，条件 (Typ. Ta=25 °C)，曲线标 S2281/-04 和 S2281-01。暗电流对反向电压图号 KSPDB0180EA，曲线也标 S2281/-04 和 S2281-01。终端电容对反向电压图号 KSPDB0181EB，条件 (Typ. Ta=25 °C, f=1 MHz)，频率和电特性表的 10 kHz 不同，曲线标 S2281-01 和 S2281/-04。这三个图号在文本层里各又出现一次。产品页只放了光谱 svg 和外形图。外形图先出现 Dimensional outline (S2281 series, unit: mm)，outline 是单数，后面又写 Dimensional outlines (unit: mm)，outlines 是复数。图号 KSPDA0080EA。图上感光面用 ɸ，ɸ 是 U+0278，S2281 与 S2281-01 写 ɸ11.3，括号写 100 mm2，S2281-04 写 ɸ7.98，括号写 50 mm2。旁边写 Glass window。BNC 注写 BNC : UG-625B/U，Core : Cathode，这两处冒号前面有空格，Case: Anode 的冒号前面没有空格。外形尺寸还写 ɸ25.0 ± 0.1、ɸ17.5 ± 0.1、5.0 ± 0.2、10.0 ± 0.1，以及 ɸ16.0 的公差 +0 和 -0.1，± 是 U+00B1。相关信息里注意事项写 Disclaimer 和 Metal, ceramic, plastic package products，技术笔记写 Si photodiodes，photodiodes 是复数。末页写 Information described in this material is current as of March, 2025，March 后面有逗号。最后一行写 Cat. No. KSPD1044E06 Mar. 2025 DN。末页没有写 Created in Japan，改印销售地址。紫外注意事项两条都以 ∙ 开头，∙ 是 U+2219，第一个字母和后面的字母之间是 U+0007。C9329-01 和 E2573 不是这一索引上的光电二极管型号，没有另开一页。记为约 2025 年 3 月。`;

const placeS2281 =
  "手册应用写 Analytical instruments 和 Optical measurement equipment。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s2386Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s2386_series_kspd1035e.pdf";

const s2386Page =
  "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 都只写 Features- High sensitivity in visible to near infrared range- Low dark current- High reliability- Superior linearity。Features 和连字符之间没有空格，连字符后面是一个空格。二级标题写在 span class=\"Txt__Limit\" 里，是一行：For visible to near IR, general-purpose photometry。二级标题下面先是一个只含不换行空格的 p，U+00A0。没有正文段。特性四条写在同一个 p 里，Features 是粗体，后面是 br。每条另起一行，行首是连字符，后面是一个普通空格：High sensitivity in visible to near infrared range、Low dark current、High reliability、Superior linearity。产品页没有写应用栏。下载标 762 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。主图 alt 写 Si photodiode product photo。";

const s2386Measure =
  "规格表没有类型，没有截止频率，没有窗材料，也没有上升时间的测量条件。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Photosensitivity: λ=960 nm，Dark current: V<sub>R</sub>=10 mV，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，Noise equivalent power: V<sub>R</sub>=0 V, λ=λp，unless otherwise noted。λ 是 U+03BB。";

const s2386SheetLead =
  `手册 ${s2386Sheet}。文件名是 s2386_series_kspd1035e.pdf。目录号 KSPD1035E09。pdf 信息里的 Title 是 Si photodiode S2386 series，photodiode 是单数。封面可见文本先写 Si photodiodes，再写 S2386 series。副题是一行：For visible to near IR, general-purpose photometry。封面没有正文段。特性没有连字符：High sensitivity in visible to near infrared range、Low dark current、High reliability、Superior linearity。应用写 Analytical instruments 和 Optical measurement equipment。产品页没有应用栏。结构表按 S2386-18K、S2386-18L、S2386-5K、S2386-44K、S2386-45K、S2386-8K 排，和索引顺序不同。窗材料注写 K=borosilicate glass, L=lens type borosilicate glass，borosilicate 的 b 是小写。反向电压 30 V、工作温度 -40 to +100 °C、贮存温度 -55 to +125 °C，六只共用，° 是 U+00B0。Note 写成 Note: Exceeding，冒号后面是一个普通空格，没有 U+0007。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。光谱范围 320 to 1100、峰值 960 nm、λp 光灵敏度 0.6 A/W、GaP LED 560 nm 的 0.38 A/W、He-Ne laser 633 nm 的 0.43 A/W、GaAs LED 930 nm 的 0.59 A/W、暗电流温度系数 1.12 times/°C，这几项印在六只中间。表头里的 λ 是 U+F06C，分流电阻单位里的 Ω 是 U+F057。短路电流单位 μA 和上升时间单位 μs 的 μ 是 U+03BC。上升时间条件 VR=0 V, RL=1 kΩ。暗电流条件 VR=10 mV，表里只有最大值。终端电容条件 VR=0 V, f=10 kHz，表头把 VR 拆开，V 和 R 之间有空格。分流电阻条件 VR=10 mV。噪声等效功率条件 VR=0 V, λ=λp，文本层在 × 两边有空格，× 是 U+00D7，指数没有写成上标。产品页 × 两边没有空格，指数写成上标。光谱图号 KSPDB0110EB，条件 (Typ. Ta=25 °C)。光灵敏度温度特性图号 KSPDB0058EC，条件 (Typ.)。指向性图号 KSPDB0111EA，条件 (Typ. Ta=25 °C)，曲线标 S2386-18L 和 S2386-18K。暗电流对反向电压图号 KSPDB0113ED，条件 (Typ. Ta=25 °C)，曲线标 S2386-8K 和 S2386-18K/-5K/-44K/-45K。产品页只放了光谱 svg 和外形图。外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。窗玻璃那句写 The glass window may extend a maximum of 0.2 mm above the upper surface of the cap.。相关信息里注意事项写 Disclaimer 和 Metal, ceramic, plastic package products。技术信息写 Si photodiode/Application circuit examples，不是 Technical note。末页写 Information described in this material is current as of April 2019。最后一行写 Cat. No. KSPD1035E09 Apr. 2019 DN。末页没有写 Created in Japan，改印销售地址，地址写 Higashi-ku。记为约 2019 年 4 月。`;

const s2387Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s2387_series_kspd1033e.pdf";

const s2387Page =
  "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：For visible to IR, general-purpose photometry。二级标题下面先是一个只含不换行空格的 p，U+00A0，然后是正文段，正文后面又是一个只含不换行空格的 p。没有特性列表，没有规格表，没有应用栏，没有光谱图，也没有外形图。下载只有手册，标 523 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。主图 alt 写 Si photodiode product photo。主图没有图注。相关产品轮播按 S12915-16R、S12915-33R、S12915-66R、S12915-1010R 排，四页相同。轮播链接是 /us/en/，没有 target。图注写 Si photodiode 再加型号。轮播图文件名是 k_s1227-16br_s1337-16br_s12915-16r_pp.xx.jpg、k_s1227-33br_s1337-33br_s12915-33r_pp_xx.jpg、k_s1227-66br_s1337-66br_s12915-66r_pp_xx.jpg 和 k_s1227-1010br_s1337-1010br_s12915-1010r_pp_xx.jpg。S12915 是别的前缀，没有放进这一页。";

const s2387SheetLead =
  `手册 ${s2387Sheet}。文件名是 s2387_series_kspd1033e.pdf。目录号 KSPD1033E06。pdf 信息里的 Title 是 Si photodiodes S2387 series，photodiodes 是复数。封面可见文本先写 Si photodiodes，再写 S2387 series。副题是一行：For visible to IR, general-purpose photometry。封面没有正文段。特性没有连字符：High sensitivity in visible to infrared range、Low dark current、High linearity。应用写 Analytical equipment 和 Optical measurement equipment, etc.。产品页没有特性列表，也没有应用栏。结构表按 S2387-16R、S2387-33R、S2387-66R、S2387-1010R 排，和索引顺序相同。窗材料 Resin potting、反向电压 30 V、工作温度 -20 to +60 °C、贮存温度 -20 to +80 °C，印在四只中间，四只共用，° 是 U+00B0。封装列的单位是 mm，写的是外形尺寸，没有写 Ceramic。注 * 后面是一个空格和 U+0007，下一行写 No dew condensation。Note 写成 Note:，冒号后面是一个普通空格，然后是 U+0007，下一行写 Exceeding。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。光谱范围 340 to 1100、峰值 960 nm、λp 光灵敏度 0.58 A/W、GaP LED 560 nm 的 0.33 A/W、He-Ne laser 633 nm 的 0.37 A/W、暗电流温度系数 1.12 times/°C，这几项印在四只中间。表头 λ 是 U+03BB。短路电流单位 µA 和上升时间单位 µs 的 µ 是 U+00B5。上升时间条件 VR=0 V, RL=1 kΩ，Ω 是 U+2126。暗电流条件 VR=10 mV，表里只有最大值。终端电容条件 VR=0 V, f=10 kHz。分流电阻条件 VR=10 mV，单位 GΩ。短路电流条件 100 lx。噪声等效功率条件 VR=0 V, λ=λp，文本层在 × 两边有空格，× 是 U+00D7，指数没有写成上标。索引 × 两边没有空格，指数写成上标，上升时间显示用的 μ 是 U+03BC。光谱图号 KSPDB0115EB，条件 (Typ. Ta=25 °C)。光灵敏度温度特性图号 KSPDB0058EC，条件 (Typ.)。暗电流对反向电压图号 KSPDB0117ED，条件 (Typ. Ta=25 ˚C)，˚ 是 U+02DA，曲线标 S2387-1010R、S2387-66R 和 S2387-16R/33R。产品页没有放这些图。外形图先写 Dimensional outlines (unit: mm)，outlines 是复数。各只图题用单数 outline，并同时写 S1337 的树脂灌封型号。图上写 The resin potting may extend a maximum of 0.1 mm above the upper surface of the package.。图上也写 Photosensitive surface 和 Anode terminal mark。S1337 已经单独成页，没有放进这一页。焊接条件写 Solder temperature: 260 °C (5 s or less, once)，并写 Solder the leads at a point at least 2 mm away from the package body.。相关信息网址写 www.hamamatsu.com/sp/ssd/doc_en.html。注意事项写 ∙ Disclaimer 和 ∙ Metal, ceramic, plastic package products，∙ 是 U+2219。技术笔记写 ∙ Si photodiodes。末页写 Information described in this material is current as of July 2022，July 后面没有逗号。最后一行写 Cat. No. KSPD1033E06 Jul. 2022 DN。末页没有写 Created in Japan，改印销售地址，地址写 Higashi-ku。记为约 2022 年 7 月。`;

const placeS2387 =
  "手册应用写 Analytical equipment 和 Optical measurement equipment, etc.。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s2506Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s2506-02_etc_kpin1048e.pdf";

const s2506Page =
  "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Plastic SIP (single in-line package)。二级标题下面先是一个只含不换行空格的 p，U+00A0。产品页没有写应用栏。下载标 659 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。";

const s2506Measure =
  "规格表没有类型，没有窗材料，也没有上升时间。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，Photosensitivity: λ=780 nm，Dark current: V<sub>R</sub>=12 V，Cutoff frequency: V<sub>R</sub>=12 V，Terminal capacitance: V<sub>R</sub>=12 V, f=1 MHz，Noise equivalent power: V<sub>R</sub>=12 V，unless otherwise noted。λ 是 U+03BB。";

const s2506SheetLead =
  `手册 ${s2506Sheet}。文件名是 s2506-02_etc_kpin1048e.pdf。目录号 KPIN1048E12。pdf 信息里的 Title 是 Si PIN photodiodes S2506/S6775/S6967 series。封面可见文本先写 S2506/S6775/S6967 series，再写 Si PIN photodiodes。副题是一行：Plastic SIP (single in-line package)。正文写 S2506/S6775 series and S6967 are Si PIN photodiodes with large active areas, molded into a clear or visible-cut plastic SIP for detecting visible to near infrared range or near infrared range only. These Si PIN photodiodes feature a high sensitivity, a high-speed response and large active areas.。high- 在行末拆开，下一行写 speed。特性行首是 U+0007。S2506-02 写 visible to near infrared range。S2506-04 写 visible-cut。S6775, S6967 写 visible to near infrared range, high sensitivity，下一行写 high-speed response, large active area。S6775-01, S6967-01 写 visible-cut, high sensitivity，下一行写 high-speed response, large active area。Plastic package: 7 × 7.8 mm 这一行行首也是 U+0007，× 是 U+00D7。Photosensitive area size 这一行行首也是 U+0007，下面写 S2506 series: 2.77 × 2.77 mm 和 S6775/S6967 series: 5.5 × 4.8 mm。应用写 FSO (free space optics)、Optical switches 和 Laser radar, etc.。产品页没有应用栏。绝对最大额定值里，封装 Plastic、反向电压 20 V、工作温度 -25 to +85 °C、贮存温度 -40 to +100 °C 印在六只中间，° 是 U+00B0。功耗 150 mW、感光面积 2.77 × 2.77 mm 和有效感光面积 7.7 mm2 印在 S2506-02 和 S2506-04 中间。S6775 和 S6967 那一组另有面积和功耗，是别的前缀，没有放进这一页。Note 写成 Note:，冒号后面是一个普通空格，然后是 U+0007，下一行写 Exceeding。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。峰值 960 nm、λp 光灵敏度 0.56 A/W、暗电流典型 0.1 nA、最大 10 nA、截止频率 25 MHz、终端电容 15 pF、噪声等效功率 1.0 × 10-14，这几项印在 S2506-02 和 S2506-04 中间，并标 *1。暗电流温度系数 1.15 times/°C 印在六只中间。表头 λ 是 U+03BB。短路电流单位 µA 的 µ 是 U+00B5。截止频率表头写 RL=50 Ω，Ω 是 U+2126，并写 -3 dB。终端电容条件 f=1 MHz。*1 写 VR=12 V。噪声等效功率文本层在 × 两边有空格，× 是 U+00D7，指数没有写成上标。产品页 × 两边没有空格，指数写成上标。光谱图号 KPINB0348EB，条件 (Typ. Ta=25 °C)，曲线标 S2506-04 和 S2506-02，并写 QE=100 %，百分号前面有空格。光灵敏度温度特性图号 KPINB0063ED，条件 (Typ.)，曲线标 S2506-02 和 S2506-04。指向性图号 KPINB0065EB，条件 (Typ. Ta=25 °C)。暗电流对反向电压图号 KPINB0168EG，条件 (Typ. Ta=25 °C)，曲线标 S2506-02/-04、S6775/-01 和 S6967/-01。暗电流对温度图号 KPINB0169EE，条件 (Typ.)，S2506-02/-04 标 VR=12 V，另外两条标 VR=10 V。终端电容对反向电压图号 KPINB0170EF，条件 (Typ. Ta=25 °C, f=1 MHz)，曲线同样标这三组。产品页只放了光谱 jpg 和外形图。外形图题写 Dimensional outline (unit: mm)，outline 是单数。图号 KPINA0084EF，与产品页资源名相同。图上 S2506 series 的 B 写成 2.77 × 2.77，A 写成 2.8 ± 0.2。ϕ5.0 的 ϕ 是 U+03D5。Center of 和 Photosensitive area 分成两行。公差写 Tolerance unless otherwise noted: ±0.1。包装写 Packing: Polyethylene pack [anti-static type]。括号里的数写 Values in parentheses indicate reference values.。焊接条件写 Solder temperature 260 °C max. (once, 10 s or less)，备注写 at least 2 mm away from lead roots。焊接 Note 的 When 前面是 U+0007，并把 product 写成 prouct。相关信息网址写 www.hamamatsu.com/sp/ssd/doc_en.html。注意事项写 ∙Notice 和 ∙Metal, ceramic, plastic package products，∙ 是 U+2219。技术笔记写 ∙Si photodiodes。末页写 Information described in this material is current as of May 2024。最后一行写 Cat. No. KPIN1048E12，后面是两个空格，再写 May 2024 DN。末页没有写 Created in Japan，改印销售地址。记为约 2024 年 5 月。`;

const placeS2506 =
  "手册应用写 FSO (free space optics)、Optical switches 和 Laser radar, etc.。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s2592Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s2592-03_etc_kspd1003e.pdf";

const s2592Page =
  "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Thermoelectrically cooled photodiode for low-light-level detection in UV to near IR。二级标题下面先是一个只含不换行空格的 p，U+00A0，然后是正文段。特性三条写在同一个 p 里，Features 是粗体，前面是 br，后面也是 br。每条另起一行，行首是连字符，后面是一个普通空格：High S/N、High UV sensitivity、Built-in thermistor allows stable operation。最后一条末尾没有句号。产品页没有写应用栏。下载标 916 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。主图 alt 写 Si photodiode product photo。主图没有图注。两只主图文件名都是 k_s2592-03_-04_pp_xx.jpg。";

const s2592Measure =
  "规格表没有类型，没有窗材料，也没有截止频率。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Photosensitivity: λ=960 nm，Dark current: V<sub>R</sub>=10 mV，Terminal capacitance: V<sub>R</sub>=0 V，Noise equivalent power: V<sub>R</sub>=0 V, λ=λp，unless otherwise noted。λ 是 U+03BB。测量条件没有写上升时间。";

const s2592SheetLead =
  `手册 ${s2592Sheet}。文件名是 s2592-03_etc_kspd1003e.pdf。目录号 KSPD1003E12。pdf 信息里的 Title 是 Si photodiodes S2592 series。封面可见文本先写 Si photodiodes，再写 S2592 series。副题分成两行：Thermoelectrically cooled photodiodes for，for 后面是两个空格再换行，下一行写 low-light-level detection in UV to near IR。产品页把 photodiodes 写成 photodiode，并合成一行。正文写 The S2592 series sensors combine a UV to near infrared Si photodiode with a thermoelectric cooler. A thermistor is also included in the same package to sense the Si photodiode chip temperature. This allows stable operation over long periods of time, making these sensors suitable for low-light-level detection where a high S/N is required. A dedicated temperature controller (C1103-04) and heatsink (A3179 series) are also available as options (sold separately).。产品页把 series sensors combine 写成型号加 combines，把 these sensors 写成 this sensor，并另写 hermetically sealed in a TO-8 package，没有写 C1103-04 和 A3179。特性没有连字符，行首是一个普通空格：High S/N、High UV sensitivity、Built-in thermistor allows stable operation.。最后一条末尾有句号。应用写 Low-light-level detection，行首也是一个普通空格。产品页没有应用栏。结构表内置光电二极管写 S1336 series，窗材料写 Sapphire glass，制冷写 One-stage TE-cooled，封装写 TO-8，这四项印在两只中间，单位栏是横线。感光面积写在各自那一行。绝对最大反向电压 5 V、工作温度 -40 to +70 °C、贮存温度 -55 to +85 °C，两只共用，° 是 U+00B0。注 *1 的 No 前面是 U+0007。Note 的 Exceeding 前面是 U+0007。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C)，没有 unless otherwise noted。光谱范围 190 to 1100、峰值 960 nm、λp 光灵敏度 0.42 A/W、暗电流温度系数 1.15 times/°C、制冷温度 35 °C，印在两只中间。制冷温度符号是 ∆，∆ 是 U+2206。表头 λ 是 U+03BB。短路电流单位 µA 和上升时间单位 µs 的 µ 是 U+00B5。上升时间条件 VR=0 V, RL=1 kΩ，Ω 是 U+2126。暗电流条件 VR=10 mV，表里只有最大值。终端电容条件 VR=0 V，没有写频率。分流电阻条件 VR=10 mV，单位 GΩ。噪声等效功率条件 VR=0 V, λ=λp，文本层在 × 两边有空格，× 是 U+00D7，指数没有写成上标。产品页 × 两边没有空格，指数写成上标，上升时间用的 μ 是 U+03BC。光谱图号 KSPDB0182EC，条件 (Typ. Ta=25 °C)，并写 QE=100%，百分号前面没有空格。光灵敏度温度特性图号 KSPDB0053EC，条件 (Typ. )，Typ 和右括号之间有空格。分流电阻对芯片温度图号 KSPDB0183EB，条件 (Typ. VR=10 mV)，曲线标 S2592-03 和 S2592-04。产品页只放了光谱 jpg 和外形图。制冷器规格表头写 TE-cooler specifications (Ta=25 °C, unless otherwise noted)。允许电流最大 1.5 A，允许电压最大 1.0 V，符号写成 VTE max。热敏电阻电阻最小 8.1 kΩ、典型 9.0 kΩ、最大 9.9 kΩ。B 常数条件 T1=25 °C, T2=-20 °C，典型 3.3 K。功耗最大 0.2 mW。制冷特性图号 KSPDB0184EB，电流电压图号 KSPDB0185EC，条件都写 (Typ. Ta=25 °C, thermal resistance of heatsink=3 °C/W)。热敏电阻温度特性图号 KIRDB0116EB，条件 (Typ.)，电阻单位 Ω 是 U+03A9。外形图题写 Dimensional outline (unit: mm)，outline 是单数。图号 KSPDA0133EB。图上 ɸ 是 U+0278。相关产品页写温度控制器 C1103-04 和散热器 A3179。A3179 外形图号 KIRDA0018EE，图上 (4 ×) ϕ3.5 的 ϕ 是 U+03D5。附件电缆 A4372-05 前面是 U+0008。这些不是这一索引上的光电二极管型号，没有另开一页。S1336 已经单独成页，没有放进这一页。相关信息网址写 http://www.hamamatsu.com/sp/ssd/doc_en.html。注意事项写 ∙ Disclaimer 和 ∙ Metal, ceramic, plastic package products，∙ 是 U+2219。技术笔记写 ∙ Si photodiodes。紫外注意事项两条都以 ∙ 开头，后面是一个空格再加 U+0007。末页写 Information described in this material is current as of February 2023。最后一行写 Cat. No. KSPD1003E12，后面是两个空格，再写 Feb. 2023 DN。末页没有写 Created in Japan，改印销售地址，地址写 Higashi-ku。记为约 2023 年 2 月。`;

const placeS2592 =
  "手册应用写 Low-light-level detection。这句话对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s2744Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s2744-08_etc_kpin1049e.pdf";

const s2744Page =
  "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes,Si photodiodes，逗号两边没有空格，末尾没有空格。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Large active area Si PIN photodiodes，photodiodes 是复数。二级标题下面是一个只含不换行空格的 p，U+00A0。没有正文段。特性五条写在同一个 p 里，Features 是粗体，后面是 br。每条另起一行，行首是连字符，后面是一个普通空格：Sensitivity matching with BGO and CsI(TI) scintillators、Low capacitance、High-speed response、High stability、Good energy resolution。CsI 和 (TI) 之间没有空格。产品页没有写应用栏。下载标 581 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。主图 alt 写 Si photodiode product photo。主图没有图注。";

const s2744Measure =
  "规格表没有类型，没有窗材料，也没有上升时间。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，Photosensitivity: λ=λp，Dark current: V<sub>R</sub>=70 V，Cutoff frequency: V<sub>R</sub>=70 V，Terminal capacitance: V<sub>R</sub>=70 V, f=1 MHz，Noise equivalent power: V<sub>R</sub>=70 V，unless otherwise noted。λ 是 U+03BB。f 和 1 之间有空格。";

const s2744SheetLead =
  `手册 ${s2744Sheet}。文件名是 s2744-08_etc_kpin1049e.pdf。目录号 KPIN1049E06。pdf 信息里的 Title 是 Si PIN photodiode S2744/S3588-08/-09，photodiode 是单数，-09 前面是斜杠。封面可见文本先写 Si PIN photodiode，再写 S2744/S3588-08, -09，-09 前面是逗号、空格和连字符。副题是一行：Large active area Si PIN photodiodes。封面没有正文段。特性没有连字符：Sensitivity matching with BGO and CsI (TI) scintillators、High quantum efficiency (Unsealed type): QE=85 % (λ=540 nm)、Low capacitance、High-speed response、High stability、Good energy resolution。CsI 和 (TI) 之间有空格。百分号前面有空格。产品页把 CsI(TI) 写成没有空格，并且没有写量子效率这一条。应用写 Scintillation detectors、Hodoscopes 和 TOF counters。产品页没有应用栏。结构表窗材料 S2744-08 写 Epoxy resin，S2744-09 写 Unsealed。感光面积 10 × 20 印在这两只中间。耗尽层厚度 0.3 mm、反向电压 100 V、功耗 100 mW、工作温度 -20 to +60 °C、贮存温度 -20 to +80 °C，四只共用，° 是 U+00B0。S3588-08 和 S3588-09 是别的前缀，索引是第 70 行和第 71 行，没有放进这一页。Note 写成 Note:，冒号后面是一个普通空格，没有 U+0007。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。光谱范围 340 to 1100、峰值 960 nm、λp 光灵敏度 0.66 A/W、暗电流典型 3 nA、最大 10 nA、暗电流温度系数 1.12 times/°C、噪声等效功率 4.7 × 10 -14，印在四只中间。表头 λ 是 U+03BB。短路电流单位 μA 的 μ 是 U+03BC。LSO 420 nm、BGO 480 nm、CsI(TI) 540 nm 写在各自那一行，表头 CsI(TI) 没有空格。S2744-08 写 0.20 A/W、0.30 A/W、0.36 A/W，短路电流 200 μA。S2744-09 写 0.22 A/W、0.33 A/W、0.41 A/W，短路电流 180 μA。截止频率表头写成 Cut-off Frequency，条件 VR=70 V。终端电容条件 f=1MHz，1 和 M 之间没有空格，另一处写 VR=70 V。截止频率 25 MHz 和终端电容 85 pF 印在 S2744-08 和 S2744-09 中间。噪声等效功率条件 VR=70 V, λ=λp，文本层在 × 两边有空格，× 是 U+00D7，指数没有写成上标。产品页 × 两边没有空格，指数写成上标，f 和 1 之间有空格。光谱图号 KPINB0265EC，条件 (Typ. Ta=25 °C)，曲线标 S2744/S3588-09 和 S2744/S3588-08。光灵敏度温度特性图号 KPINB0093ED，条件 (Typ.)。暗电流对反向电压图号 KPINB0220EB，条件 (Typ. Ta=25 °C)。终端电容对反向电压图号 KPINB0222EB，条件 (Typ. Ta=25 °C, f=1 MHz)，曲线标 S2744-08/-09 和 S3588-08/-09。产品页只放了光谱 jpg 和外形图。外形图题写 Dimensional outline (unit: mm)，outline 是单数。S2744-08 图号 KPINA0039EC，图上感光面写 Active area 10 × 20，并写 Resin surface、Photosensitive surface 和 White ceramic。灌封那句写 The potting resin may extend a maximum of 0.1 mm beyond the upper surface of the package.。S2744-09 图号 KPINA0108EA，图上感光面也写 Active area 10 × 20。两张图的引线文本层都写成 ȁ0.45，ȁ 是 U+0201。末页写 Information described in this material is current as of October, 2011，October 后面有逗号。最后一行写 Cat. No. KPIN1049E06 Oct. 2011 DN，Oct 前面是一个空格。末页没有写 Created in Japan，改印销售地址，地址写 Higashi-ku。记为约 2011 年 10 月。`;

const placeS2744 =
  "手册应用写 Scintillation detectors、Hodoscopes 和 TOF counters。这些句子对不上本站的应用标签，所以不放在应用下面。TOF counters 没有写成测量物体远近，也没有写 iTOF 或 dTOF，所以不放在技术下面。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s2744Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，金属、陶瓷和塑料产品注意事项 Precautions / Metal, Ceramic, Plastic products 标 290 KB/PDF。选型指南 Selection guide / Si photodiodes 标 6.9 MB/PDF，技术笔记 Technical note / X-ray detectors 标 2.4 MB/PDF。";

const s2833Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s5627-01_etc_kspd1025e.pdf";

const s2833Page =
  "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 都写 Features-Visible to near IR range。Features 和连字符之间没有空格，连字符后面也没有空格。型号区 class 含 Type--Migration。二级标题下面是一个只含不换行空格的 p，U+00A0。没有正文段。特性一条写在同一个 p 里，Features 是粗体，后面是 br。这一条另起一行，行首是连字符，后面是一个普通空格：Visible to near IR range。产品页没有写应用栏。下载标 678 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。主图没有图注。";

const s2833Measure01 =
  "规格表没有类型，没有截止频率，没有窗材料，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，Photosensitivity: λ=λp，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=1 V，1 和 V 之间有空格，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，unless otherwise noted。测量条件没有写上升时间。";

const s2833Measure04 =
  "规格表没有类型，没有截止频率，没有窗材料，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Photosensitivity:λ=λp，λ 是 U+03BB，冒号后面没有空格，Dark current: V<sub>R</sub>=1 V，1 和 V 之间有空格，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，unless otherwise noted。测量条件没有写上升时间。";

const s2833SheetLead =
  `手册 ${s2833Sheet}。文件名是 s5627-01_etc_kspd1025e.pdf。目录号 KSPD1025E10。pdf 信息里的 Title 是 Si photodiodes S5627-01, S4797-01, S2388-01, etc.。封面可见文本先写 Si photodiodes，再写 S5627-01、S4797-01、S2833-01 etc.，没有写 S2388-01。副题是一行：Photodiodes molded into clear plastic packages。产品页把 packages 写成 package。正文写 These are Si photodiodes molded into clear plastic packages. Two types are available with sensitivity in the visible range and in the visible to near IR range. Two photosensitive areas of 1.3 × 1.3 mm and 2.4 × 2.8 mm are also available. The S5627-01 provides a spectral response characteristic similar to the visible range sensitivity without using visual-compensated filters.。visual-compensated 在行末拆开，写成 visual-compen- 再接 sated。特性行首是 U+0007：S5627-01: Visible range (Filterless type)、S4797-01, S6931-01: Visible to near IR range，下一行写 (Suppressed IR sensitivity type)、S2833-01, S4011-06DS: Visible to near IR range。没有写 S2833-04。应用写 Exposure meters、Illuminometers、Stroboscope light control、Copier、Display light control、Optical switches, etc.。Illuminometers 这一行行首是 U+0007。产品页没有应用栏。结构表 S2833-04 外形 (2)，S2833-01 外形 (4)，感光面积都是 2.4 × 2.8 mm，有效感光面积都是 6.6 mm2。DIP type 印在 S6931-01 和 S4797-01 中间，位置在 S5627-01 到 S2833-04 这一组的中部。Surface mount type 印在 S2833-01 和 S4011-06DS 中间。反向电压 10 V、工作温度 -25 to +85 °C、贮存温度 -40 to +100 °C 印在六只中间，落在 S4797-01 和 S2833-04 之间，° 是 U+00B0。S5627-01、S6931-01、S4797-01 和 S4011-06DS 是别的前缀，没有放进这一页。注 *1 写成 *1: N，下一行 o 前面是 U+0007，接 dew condensation。Note 的 Exceeding 前面是 U+0007。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。GaP LED 560 nm 的 0.33 A/W、短路电流 6.5 µA、上升时间 2.5 µs、终端电容 700 pF、分流电阻典型 100 GΩ 印在 S2833-04 和 S2833-01 中间。µ 是 U+00B5，Ω 是 U+2126。光谱范围 320 to 1100 的 320 to 印在这两只中间，1100 印在 S2833-01 下一行。峰值 960 nm、λp 光灵敏度 0.58 A/W、He-Ne laser 633 nm 的 0.38 A/W、红外灵敏度比 -、短路电流温度系数 0.1、暗电流最大 10 pA、暗电流温度系数 1.12 times/°C、分流电阻最小 10 GΩ 印在 S2833-01 这一行。表头 λ 是 U+03BB。短路电流条件 100 lx。上升时间条件 VR=0 V, RL=1 kΩ。终端电容条件 VR=0 V, f=10 kHz。暗电流条件 VR=1 V。分流电阻条件 VR=10 mV。产品页上升时间用的 μ 是 U+03BC。无铅焊接那句写 This product does not support lead-free soldering temperature. For details on reflow soldering conditions for surface-mount conponents, please contact our sales office.。conponents 少了一个 m。光谱图号 KSPDB0129EE，条件 (Typ. Ta=25 °C)，曲线标 S2833-01/-04 和 S4011-06DS。上升时间对负载电阻图号 KSPDB0130EE，条件 (Typ. Ta=25 °C, VR=0 V)，曲线也标 S2833-01/-04。暗电流对反向电压图号 KSPDB0131EE。分流电阻对温度图号 KSPDB0132EE，条件 (Typ. VR=10 mV)，曲线标 S2833-01/-04。文本层里 KSPDB0129EE、KSPDB0130EE、KSPDB0131EE 各又出现一次，KSPDB0132E 少写最后一个 E。产品页只放了光谱图和外形图。外形图先写 Dimensional outlines (unit: mm)，outlines 是复数，各只图题用单数 outline。S2833-04 的图题写 (2) S6931-01, S2833-04，图号 KSPDA0184EB。图上 A 写成 S6931-01 0.6、S2833-04 0.7。公差写 Tolerance unless otherwise noted: ±0.1，± 是 U+00B1。引线写 Lead surface finish: Silver plating。包装写 Standard packing: Stick (50 pcs/stick)。S2833-01 图号 KSPDA0123EC，图题写 (4) S2833-01。图上写 14.5 ± 0.3，并有两处 0.3 max.。相关信息网址写 www.hamamatsu.com/sp/ssd/doc_en.html。注意事项写 ∙ Disclaimer、∙ Metal, ceramic, plastic package products 和 ∙ Surface mount type products，∙ 是 U+2219。技术笔记写 ∙ Si photodiode，photodiode 是单数。末页写 Information described in this material is current as of January 2023。最后一行写 Cat. No. KSPD1025E10 Jan. 2023 DN。末页没有写 Created in Japan，改印销售地址，地址写 Higashi-ku。记为约 2023 年 1 月。`;

const placeS2833 =
  "手册应用写 Exposure meters、Illuminometers、Stroboscope light control、Copier、Display light control 和 Optical switches, etc.。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s3071Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s3071_etc_kpin1044e.pdf";

const s3071Page =
  "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Large area, high-speed Si PIN photodiode，photodiode 是单数。二级标题下面先是一个只含不换行空格的 p，U+00A0，然后是正文段。特性三条写在同一个 p 里，Features 是粗体，前面是 br，后面也是 br。每条另起一行，行首是连字符，后面是一个普通空格。产品页没有写应用栏。下载标 597 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。主图没有图注。";

const s3071Measure =
  "规格表没有类型，没有窗材料，也没有上升时间。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，Photosensitivity: λ=780 nm，Dark current: V<sub>R</sub>=24 V，Cutoff frequency: V<sub>R</sub>=24 V，Terminal capacitance: V<sub>R</sub>=24 V, f=1 MHz, λ=λp，Noise equivalent power: V<sub>R</sub>=24 V, λ=λp，unless otherwise noted。λ 是 U+03BB。终端电容那一截在 f=1 MHz 后面还写了 λ=λp。";

const s3071SheetLead =
  `手册 ${s3071Sheet}。文件名是 s3071_etc_kpin1044e.pdf。目录号 KPIN1044E08。pdf 信息里的 Title 是空的。封面可见文本先写 Si PIN photodiodes，再写 S3071、S3072、S3399、S3883。副题是一行：Large area, high-speed Si PIN photodiodes，photodiodes 是复数。产品页把 photodiodes 写成 photodiode。正文写 The S3071, S3072, S3399 and S3883 are Si PIN photodiodes having a relatively large photosensitive area from ϕ1.5 to ϕ5.0 mm yet they offer excellent frequency response from 40 to 300 MHz. These photodiodes are suitable for FSO (free space optics) and high-speed pulsed light detection.。ϕ5.0 在行末，下一行才写 mm。free space 在行末，下一行才写 optics。ϕ 是 U+03D5。FSO 和左括号之间有一个空格。产品页正文把 are 写成 is，把 they 写成 it，并写成 This photodiode，频率只写一只自己的数，FSO 和左括号之间没有空格。特性没有连字符：Photosensitive area size，下面按型号写 S3071: ϕ5.0 mm、S3072: ϕ3.0 mm、S3399: ϕ3.0 mm、S3883: ϕ1.5 mm。Cutoff frequency 下面写 S3071: 40 MHz (VR=24 V)、S3072: 45 MHz (VR=24 V)、S3399: 100 MHz (VR=10 V)、S3883: 300 MHz (VR=20 V)。High reliability: TO-5/8 metal package。应用写 FSO 和 High-speed pulsed light detection。产品页没有应用栏。结构表窗材料 S3071 写 (1)/K，S3072 写 (2)/K。封装 TO-8 印在 S3071 这一行。TO-5 印在 S3399 这一行。S3072 和 S3883 的封装格没有词。感光面积 ϕ5.0 和有效感光面积 19.6 mm2 印在 S3071 这一行。ϕ3.0 和 7.0 mm2 印在 S3072 这一行。反向电压 50 V 印在 S3071 和 S3072 中间。功耗 50 mW、工作温度 -40 to +100 °C、贮存温度 -55 to +125 °C 印在四只中间，° 是 U+00B0。反向电压 30 V 印在 S3399 和 S3883 中间。注 *1 写 Window material K=borosilicate glass，borosilicate 的 b 是小写。注 *2 写成 *2:，下一行 No 前面是 U+0007，接 condensation。Note 写成 Note:，下一行 Exceeding 前面是 U+0007。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。光谱范围 320 to 1060、峰值 920 nm、λp 光灵敏度 0.6 A/W、660 nm 的 0.47 A/W、780 nm 的 0.54 A/W、830 nm 的 0.56 A/W、暗电流温度系数 1.15 times/°C，印在 S3071 和 S3072 中间。表头 λ 是 U+03BB。短路电流单位 µA 的 µ 是 U+00B5。截止频率表头写 RL=50 Ω，Ω 是 U+2126。终端电容表头写 f=1 MHz。噪声等效功率条件 λ=λp。*3 写 VR=24 V。S3071 这一行短路电流 17 µA，暗电流典型 0.5 nA、最大 10 nA，截止频率 40 MHz，终端电容 18 pF，噪声等效功率 2.1 × 10-14。S3072 这一行短路电流 6.5 µA，暗电流典型 0.3 nA、最大 10 nA，截止频率 45 MHz，终端电容 7 pF，噪声等效功率 1.6 × 10-14。这些数都标 *3。噪声等效功率文本层在 × 两边有空格，× 是 U+00D7，指数没有写成上标。产品页 × 两边没有空格，指数写成上标。S3399 和 S3883 是别的前缀，索引是第 67 行和第 76 行，没有放进这一页。光谱图号 KPINB0147EB，条件 (Typ. Ta=25 °C)，曲线标 S3399, S3883 和 S3071, S3072。光灵敏度温度特性图号 KPINB0148EB，条件 (Typ.)，曲线同样标这两组。暗电流对反向电压图号 KPINB0149EA，条件 (Typ. Ta=25 °C)。终端电容对反向电压图号 KPINB0150EA，条件 (Typ. Ta=25 °C, f=1 MHz)。这四个图号在文本层里各又出现一次。产品页只放了光谱 jpg 和外形图。外形图先写 Dimensional outlines (unit: mm)，outlines 是复数。S3071 图题另写 Dimensional outline (S1722-02, S3071, unit: mm)，outline 是单数。图号 KPINA0027ED，文本层又出现一次。图上 ɸ 是 U+0278。窗玻璃那句写 The glass window may extend a maximum of 0.2 mm above the upper surface of the cap.。感光面中心到管帽中心写 -0.4≤X≤+0.4 和 -0.4≤Y≤+0.4。S3072 图号 KPINA0024ED，文本层又出现一次。窗玻璃那句写 0.15 mm。中心偏移写 -0.3≤X≤+0.3 和 -0.3≤Y≤+0.3。S1722-02 不是这一索引上的型号，没有另开一页。相关信息网址写 www.hamamatsu.com/sp/ssd/doc_en.html。注意事项写 ∙ Disclaimer 和 ∙ Metal, ceramic, plastic package products，∙ 是 U+2219。Catalog 下面写 ∙ Technical note / Si photodiodes。末页写 Information described in this material is current as of April, 2025，April 后面有逗号。最后一行写 Cat. No. KPIN1044E08 Apr. 2025 DN。末页没有写 Created in Japan，改印销售地址，地址写 Chuo-ku。记为约 2025 年 4 月。`;

const placeS3071 =
  "手册应用写 FSO 和 High-speed pulsed light detection。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s3204Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s3204-08_etc_kpin1051e.pdf";

const s3204Page =
  "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes,Si photodiodes，逗号两边没有空格，末尾没有空格。name=\"description\" 和 og:description 都写 Features-Sensitivity matching with BGO and CsI(TI) scintillators-Low capacitance-High-speed response-High stability-Good energy resolution。Features 和连字符之间没有空格，连字符后面也没有空格。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Large photosensitive area Si PIN photodiodes，photodiodes 是复数。二级标题下面是一个只含不换行空格的 p，U+00A0。没有正文段。特性五条写在同一个 p 里，Features 是粗体，后面是 br。每条另起一行，行首是连字符，后面是一个普通空格：Sensitivity matching with BGO and CsI(TI) scintillators、Low capacitance、High-speed response、High stability、Good energy resolution。CsI 和 (TI) 之间没有空格。产品页没有写应用栏。下载标 569 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。主图没有图注。";

const s3204Measure =
  "规格表没有类型，没有窗材料，也没有上升时间。表头 Package category 的 c 是小写。测量条件在 unless otherwise noted 后面有 br。写成 Ta=25 ℃，℃ 是 U+2103，Typ.，unless otherwise noted，下一行写 Photosensitivity: λ=λp，Dark current: V<sub>R</sub>=70 V，Cutoff frequency: V<sub>R</sub>=70 V，Terminal capacitance: V<sub>R</sub>=70 V, f=1 MHz，Noise equivalent power: V<sub>R</sub>=70 V。λ 是 U+03BB。f 和 1 之间有空格。";

const s3204SheetLead =
  `手册 ${s3204Sheet}。文件名是 s3204-08_etc_kpin1051e.pdf。目录号 KPIN1051E10。pdf 信息里的 Title 是 s3204_etc_kpin1051e10.indd。封面可见文本先写 Si PIN photodiode，photodiode 是单数，再写 S3204/S3584 series。副题是一行：Large active area Si PIN photodiodes。产品页二级标题把 active 写成 photosensitive。封面没有正文段。特性没有连字符：Sensitivity matching with BGO and CsI (TI) scintillators、High quantum efficiency (Unsealed type): QE=85 % (λ=540 nm)、Low capacitance、High-speed response、High stability、Good energy resolution。CsI 和 (TI) 之间有空格。百分号前面有空格。文本层把 efficiency 拆成 effi 和 ciency。产品页把 CsI(TI) 写成没有空格，并且没有写量子效率这一条。应用写 Scintillation detectors、Hodoscopes 和 TOF counters。产品页没有应用栏。结构表窗材料 S3204-08 写 Epoxy resin，S3204-09 写 Unsealed。感光面积 18 × 18 印在这两只中间。耗尽层厚度 0.3 mm、反向电压 100 V、功耗 100 mW、工作温度 -20 to +60 °C、贮存温度 -20 to +80 °C，印在 S3204-09 和 S3584-08 中间，四只共用，° 是 U+00B0。反向电压表头写成 V R max，V 和 R 之间有空格。S3584-08 和 S3584-09 是别的前缀，索引是第 68 行和第 69 行，没有放进这一页。Note 写成 Note:，冒号后面是一个普通空格，没有 U+0007。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。光谱范围 340 to 1100、峰值 960 nm、λp 光灵敏度 0.66 A/W、暗电流温度系数 1.12 times/°C，印在 S3204-09 和 S3584-08 中间。表头 λ 是 U+03BB。短路电流单位 μA 的 μ 是 U+03BC。表头把 coefficient 拆成 coeffi 和 cient。LSO 420 nm、BGO 480 nm、CsI(TI) 540 nm 写在各自那一行，表头 CsI(TI) 没有空格。S3204-08 写 0.20 A/W、0.30 A/W、0.36 A/W，短路电流 340 μA。S3204-09 写 0.22 A/W、0.33 A/W、0.41 A/W，短路电流 300 μA。暗电流典型 6 nA、最大 20 nA、截止频率 20 MHz、终端电容 130 pF、噪声等效功率 6.6 × 10 -14，印在 S3204-08 和 S3204-09 中间。截止频率表头写成 Cut-off Frequency。终端电容条件 f=1MHz，1 和 M 之间没有空格。噪声等效功率文本层在 × 两边有空格，× 是 U+00D7，指数没有写成上标，10 和 -14 之间有空格。产品页 × 两边没有空格，指数写成上标，f 和 1 之间有空格。光谱图一边图号 KPINB0227ED，条件 (Typ. Ta=25 °C)，曲线标 S3204/S3584-08。另一边图号 KPINB0264ED，条件同样写 (Typ. Ta=25 °C)，曲线标 S3204/S3584-09。光灵敏度温度特性图号 KPINB0093ED，条件 (Typ.)。暗电流对反向电压图号 KPINB0228EE，条件 (Typ. Ta=25 °C)，曲线标 S3204-08/-09 和 S3584-08/-09。终端电容对反向电压图号 KPINB0230EE，条件 (Typ. Ta=25 °C, f=1 MHz)，曲线标 S3584-08/-09 和 S3204-08/-09。产品页只放了光谱图和外形图。外形图题写 Dimensional outline (unit: mm)，outline 是单数。S3204-08 图号 KPINA0040EC，图上感光面写 Active area 18 × 18，并写 Resin、Photosensitive surface 和 White ceramic。S3204-09 图号 KPINA0110EA，图上感光面也写 Active area 18 × 18，并写 Photosensitive surface 和 White ceramic，文本层没有 Resin。两张图的引线都写成 0.45。外形尺寸写 25.5 +0 和 -0.6、3.4、2.54 ± 0.2、1.2、10、1.75、5.0 ± 0.2，± 是 U+00B1。末页写 Information described in this material is current as of January, 2012，January 后面有逗号。最后一行写 Cat. No. KPIN1051E10 Jan. 2012 DN。末页没有写 Created in Japan，改印销售地址，地址写 Higashi-ku。记为约 2012 年 1 月。`;

const placeS3204 =
  "手册应用写 Scintillation detectors、Hodoscopes 和 TOF counters。这些句子对不上本站的应用标签，所以不放在应用下面。TOF counters 没有写成测量物体远近，也没有写 iTOF 或 dTOF，所以不放在技术下面。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s3584Measure =
  "规格表没有类型，没有窗材料，也没有上升时间。表头 Package category 的 c 是小写。测量条件写成一行，没有 br：Ta=25 ℃，℃ 是 U+2103，Typ.，Photosensitivity: λ=λp，Dark current: V<sub>R</sub>=70 V，Cutoff frequency: V<sub>R</sub>=70 V，Terminal capacitance: V<sub>R</sub>=70 V, f=1 MHz，Noise equivalent power: V<sub>R</sub>=70 V，unless otherwise noted。λ 是 U+03BB。f 和 1 之间有空格。";

const s3584SheetLead =
  `手册 ${s3204Sheet}。文件名是 s3204-08_etc_kpin1051e.pdf。目录号 KPIN1051E10。pdf 信息里的 Title 是 s3204_etc_kpin1051e10.indd。封面可见文本先写 Si PIN photodiode，photodiode 是单数，再写 S3204/S3584 series。副题是一行：Large active area Si PIN photodiodes。产品页二级标题把 active 写成 photosensitive。封面没有正文段。特性没有连字符：Sensitivity matching with BGO and CsI (TI) scintillators、High quantum efficiency (Unsealed type): QE=85 % (λ=540 nm)、Low capacitance、High-speed response、High stability、Good energy resolution。CsI 和 (TI) 之间有空格。百分号前面有空格。文本层把 efficiency 拆成 effi 和 ciency。产品页把 CsI(TI) 写成没有空格，并且没有写量子效率这一条。应用写 Scintillation detectors、Hodoscopes 和 TOF counters。产品页没有应用栏。结构表窗材料 S3584-08 写 Epoxy resin，S3584-09 写 Unsealed。感光面积 28 × 28 印在这两只中间。耗尽层厚度 0.3 mm、反向电压 100 V、功耗 100 mW、工作温度 -20 to +60 °C、贮存温度 -20 to +80 °C，印在 S3204-09 和 S3584-08 中间，四只共用，° 是 U+00B0。反向电压表头写成 V R max，V 和 R 是分开的词。S3204-08 和 S3204-09 已经单独成页。Note 写成 Note:，冒号后面是一个普通空格，没有 U+0007。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。光谱范围 340 to 1100、峰值 960 nm、λp 光灵敏度 0.66 A/W、暗电流温度系数 1.12 times/°C，印在 S3204-09 和 S3584-08 中间。表头 λ 是 U+03BB。短路电流单位 μA 的 μ 是 U+03BC。表头把 coefficient 拆成 coeffi 和 cient。LSO 420 nm、BGO 480 nm、CsI(TI) 540 nm 写在各自那一行，表头 CsI(TI) 没有空格。S3584-08 写 0.20 A/W、0.30 A/W、0.36 A/W，短路电流 780 μA。S3584-09 写 0.22 A/W、0.33 A/W、0.41 A/W，短路电流 730 μA。暗电流典型 10 nA、最大 30 nA、截止频率 10 MHz、终端电容 300 pF、噪声等效功率 8.6 × 10 -14，印在 S3584-08 和 S3584-09 中间。截止频率表头写成 Cut-off Frequency。终端电容条件 f=1MHz，1 和 M 之间没有空格。噪声等效功率文本层把 8.6、×、10、-14 拆开，× 是 U+00D7，指数没有写成上标，10 和 -14 之间有空格。产品页 × 两边没有空格，指数写成上标，f 和 1 之间有空格。光谱图一边图号 KPINB0227ED，条件 (Typ. Ta=25 °C)，曲线标 S3204/S3584-08。另一边图号 KPINB0264ED，条件同样写 (Typ. Ta=25 °C)，曲线标 S3204/S3584-09。光灵敏度温度特性图号 KPINB0093ED，条件 (Typ.)。暗电流对反向电压图号 KPINB0228EE，条件 (Typ. Ta=25 °C)，曲线标 S3204-08/-09 和 S3584-08/-09。终端电容对反向电压图号 KPINB0230EE，条件 (Typ. Ta=25 °C, f=1 MHz)，曲线标 S3584-08/-09 和 S3204-08/-09。产品页只放了光谱图和外形图。外形图题写 Dimensional outline (unit: mm)，outline 是单数。S3584-08 图号 KPINA0041ED，图上感光面写 Active area 28 × 28，并写 Resin、Photosensitive surface 和 White ceramic。S3584-09 图号 KPINA0111EA，图上感光面也写 Active area 28 × 28，并写 Photosensitive surface 和 White ceramic，文本层没有 Resin。两张图的引线都写成 0.45。外形尺寸写 35.6 +0 和 -0.8、3.4、2.54 ± 0.2、1.2、10、1.75、5.0 ± 0.2，± 是 U+00B1。末页写 Information described in this material is current as of January, 2012，January 后面有逗号。最后一行写 Cat. No. KPIN1051E10 Jan. 2012 DN。末页没有写 Created in Japan，改印销售地址，地址写 Higashi-ku。记为约 2012 年 1 月。`;

const s3588Page =
  "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes,Si photodiodes，逗号两边没有空格，末尾没有空格。name=\"description\" 和 og:description 都写 Features-Sensitivity matching with BGO and CsI(TI) scintillators-Low capacitance-High-speed response-High stability-Good energy resolution。Features 和连字符之间没有空格，连字符后面也没有空格。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Large photosensitive area Si PIN photodiode，photodiode 是单数。二级标题下面是一个只含不换行空格的 p，U+00A0。没有正文段。特性五条写在同一个 p 里，Features 是粗体，后面是 br。每条另起一行，行首是连字符，后面是一个普通空格：Sensitivity matching with BGO and CsI(TI) scintillators、Low capacitance、High-speed response、High stability、Good energy resolution。CsI 和 (TI) 之间没有空格。产品页没有写应用栏。下载标 581 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。主图没有图注。";

const s3588SheetLead =
  `手册 ${s2744Sheet}。文件名是 s2744-08_etc_kpin1049e.pdf。目录号 KPIN1049E06。pdf 信息里的 Title 是 Si PIN photodiode S2744/S3588-08/-09，photodiode 是单数，-09 前面是斜杠。封面可见文本先写 Si PIN photodiode，再写 S2744/S3588-08, -09，-09 前面是逗号、空格和连字符。副题是一行：Large active area Si PIN photodiodes。产品页二级标题把 active 写成 photosensitive，并把 photodiodes 写成 photodiode。封面没有正文段。特性没有连字符：Sensitivity matching with BGO and CsI (TI) scintillators、High quantum efficiency (Unsealed type): QE=85 % (λ=540 nm)、Low capacitance、High-speed response、High stability、Good energy resolution。CsI 和 (TI) 之间有空格。百分号前面有空格。产品页把 CsI(TI) 写成没有空格，并且没有写量子效率这一条。应用写 Scintillation detectors、Hodoscopes 和 TOF counters。产品页没有应用栏。结构表窗材料 S3588-08 写 Epoxy resin，S3588-09 写 Unsealed。感光面积 3 × 30 印在这两只中间。耗尽层厚度 0.3 mm、反向电压 100 V、功耗 100 mW、工作温度 -20 to +60 °C、贮存温度 -20 to +80 °C，四只共用，° 是 U+00B0。S2744-08 和 S2744-09 已经单独成页。Note 写成 Note:，冒号后面是一个普通空格，没有 U+0007。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。光谱范围 340 to 1100、峰值 960 nm、λp 光灵敏度 0.66 A/W、暗电流典型 3 nA、最大 10 nA、暗电流温度系数 1.12 times/°C、噪声等效功率 4.7 × 10 -14，印在四只中间。表头 λ 是 U+03BB。短路电流单位 μA 的 μ 是 U+03BC。LSO 420 nm、BGO 480 nm、CsI(TI) 540 nm 写在各自那一行，表头 CsI(TI) 没有空格。S3588-08 写 0.20 A/W、0.30 A/W、0.36 A/W，短路电流 100 μA。S3588-09 写 0.22 A/W、0.33 A/W、0.41 A/W，短路电流 80 μA。截止频率表头写成 Cut-off Frequency，条件 VR=70 V。终端电容条件 f=1MHz，1 和 M 之间没有空格，另一处写 VR=70 V。截止频率 40 MHz 和终端电容 40 pF 印在 S3588-08 和 S3588-09 中间。噪声等效功率条件 VR=70 V, λ=λp，文本层在 × 两边有空格，× 是 U+00D7，指数没有写成上标。产品页 × 两边没有空格，指数写成上标，f 和 1 之间有空格。光谱图号 KPINB0265EC，条件 (Typ. Ta=25 °C)，曲线标 S2744/S3588-09 和 S2744/S3588-08。光灵敏度温度特性图号 KPINB0093ED，条件 (Typ.)。暗电流对反向电压图号 KPINB0220EB，条件 (Typ. Ta=25 °C)。终端电容对反向电压图号 KPINB0222EB，条件 (Typ. Ta=25 °C, f=1 MHz)，曲线标 S2744-08/-09 和 S3588-08/-09。产品页只放了光谱 jpg 和外形图。外形图题写 Dimensional outline (unit: mm)，outline 是单数。S3588-08 图号 KPINA0042EC，图上感光面写 Active area 3 × 30，并写 Resin surface、Photosensitive surface 和 White ceramic。灌封那句写 The potting resin may extend a maximum of 0.1 mm beyond the upper surface of the package.。S3588-09 图号 KPINA0109EA，图上感光面也写 Active area 3 × 30，文本层没有 Resin。两张图的引线文本层都写成 ȁ0.45，ȁ 是 U+0201。外形尺寸写 34.0 +0 和 -0.8、5.8 +0 和 -0.4、1.2、1.52 ± 0.2、0.45、10、1.1、2.5 ± 0.2，± 是 U+00B1。末页写 Information described in this material is current as of October, 2011，October 后面有逗号。最后一行写 Cat. No. KPIN1049E06 Oct. 2011 DN，Oct 前面是一个空格。末页没有写 Created in Japan，改印销售地址，地址写 Higashi-ku。记为约 2011 年 10 月。`;

const s2833Docs01 =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，表面贴装产品注意事项 Precautions / Surface mount type products 标 407 KB/PDF。选型指南 Selection guide / Si photodiodes 标 6.9 MB/PDF，技术笔记 Technical note / Si photodiodes 标 2.8 MB/PDF。";

const s4011Page =
  "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 都写 Features-Visible to near IR range。Features 和连字符之间没有空格，连字符后面也没有空格。型号区 class 含 Type--Migration。二级标题下面是一个只含不换行空格的 p，U+00A0。没有正文段。特性一条写在同一个 p 里，Features 是粗体，后面是 br。这一条另起一行，行首是连字符，后面是一个普通空格：Visible to near IR range。产品页没有写应用栏。下载标 678 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。当前面包屑的 aria-label 写 Si photodiode S4011-06DS。主图没有 alt，也没有图注。";

const s4011Measure =
  "规格表没有类型，没有截止频率，没有窗材料，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Photosensitivity: λ=λp，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=1 V，1 和 V 之间有空格，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，unless otherwise noted。测量条件没有写上升时间。";

const s4011SheetLead =
  `手册 ${s2833Sheet}。文件名是 s5627-01_etc_kspd1025e.pdf。目录号 KSPD1025E10。pdf 信息里的 Title 是 Si photodiodes S5627-01, S4797-01, S2388-01, etc.。封面可见文本先写 Si photodiodes，再写 S5627-01、S4797-01、S2833-01 etc.，没有写 S2388-01，也没有写 S4011-06DS。副题是一行：Photodiodes molded into clear plastic packages。产品页二级标题没有写 Si，把 Photodiodes 写成 Photodiode，把 packages 写成 package。正文写 These are Si photodiodes molded into clear plastic packages. Two types are available with sensitivity in the visible range and in the visible to near IR range. Two photosensitive areas of 1.3 × 1.3 mm and 2.4 × 2.8 mm are also available. The S5627-01 provides a spectral response characteristic similar to the visible range sensitivity without using visual-compensated filters.。visual-compensated 在行末拆开，写成 visual-compen- 再接 sated。特性行首是 U+0007：S5627-01: Visible range (Filterless type)、S4797-01, S6931-01: Visible to near IR range，下一行写 (Suppressed IR sensitivity type)、S2833-01, S4011-06DS: Visible to near IR range。没有写 S2833-04。应用写 Exposure meters、Illuminometers、Stroboscope light control、Copier、Display light control、Optical switches, etc.。Illuminometers 这一行行首是 U+0007。产品页没有应用栏。结构表 S4011-06DS 外形 (5)，感光面积 1.3 × 1.3 mm，有效感光面积 1.6 mm2。Surface mount type 印在 S2833-01 和 S4011-06DS 中间。反向电压 10 V、工作温度 -25 to +85 °C、贮存温度 -40 to +100 °C 印在六只中间，落在 S4797-01 和 S2833-04 之间，° 是 U+00B0。S5627-01、S6931-01、S4797-01、S2833-01 和 S2833-04 是别的前缀。S2833 已经单独成页。S4797-01 索引是第 80 行，S5627-01 是第 83 行，S6931-01 是第 99 行，没有放进这一页。注 *1 写成 *1: N，下一行 o 前面是 U+0007，接 dew condensation。Note 的 Exceeding 前面是 U+0007。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。S4011-06DS 这一行写短路电流 1.9 µA、上升时间 0.5 µs、终端电容 200 pF、分流电阻典型 250 GΩ。µ 是 U+00B5，Ω 是 U+2126。短路电流条件 100 lx。上升时间条件 VR=0 V, RL=1 kΩ。终端电容条件 VR=0 V, f=10 kHz。分流电阻条件 VR=10 mV，典型值落在 Typ. 那一列。峰值 960 nm、λp 光灵敏度 0.58 A/W、He-Ne laser 633 nm 的 0.38 A/W、红外灵敏度比 -、短路电流温度系数 0.1、暗电流最大 10 pA、暗电流温度系数 1.12 times/°C、分流电阻最小 10 GΩ 印在 S2833-01 这一行。光谱范围 320 to 印在 S2833-04 和 S2833-01 中间，1100 印在 S2833-01 和 S4011-06DS 中间。表头 λ 是 U+03BB。产品页上升时间用的 μ 是 U+03BC。无铅焊接那句写 This product does not support lead-free soldering temperature. For details on reflow soldering conditions for surface-mount conponents, please contact our sales office.。conponents 少了一个 m。光谱图号 KSPDB0129EE，条件 (Typ. Ta=25 °C)，曲线标 S2833-01/-04 和 S4011-06DS。上升时间对负载电阻图号 KSPDB0130EE，条件 (Typ. Ta=25 °C, VR=0 V)，曲线标 S2833-01/-04、S5627-01、S4011-06DS 和 S4797-01。暗电流对反向电压图号 KSPDB0131EE，条件 (Typ. Ta=25 °C)，曲线标 S5627-01、S6931-01、S2833-01/-04、S4011-06DS 和 S4797-01。分流电阻对温度图号 KSPDB0132EE，条件 (Typ. VR=10 mV)，曲线标 S4797-01、S4011-06DS、S2833-01/-04、S6931-01 和 S5627-01。文本层里 KSPDB0129EE、KSPDB0130EE、KSPDB0131EE 各又出现一次，KSPDB0132E 少写最后一个 E。产品页只放了光谱图和外形图。外形图先写 Dimensional outlines (unit: mm)，outlines 是复数，S4011-06DS 图题写 (5) S4011-06DS。图号 KSPDA0163ED，文本层又出现一次。图上写 4.1 ± 0.2 和 5.0 ± 0.2，旁边写 (Including burr)，并写 7.0 ± 0.3、2.54、1.5 ± 0.4、0.7 ± 0.3、0.1 ± 0.1，以及 4.8*、4.7*、4.0*。± 是 U+00B1。图上写 Photosensitive area、Photosensitive surface、Anode、Cathode、NC。公差写 Tolerance unless otherwise noted: ±0.1。位置精度写 Position accuracy of photosensitive area center with respect to the package dimensions marked *，下一行写 X, Y≤±0.2，再写 θ≤±2°。引线写 Lead surface finish: Silver plating。包装写 Standard packing: Stick (50 pcs/stick)。相关信息网址写 www.hamamatsu.com/sp/ssd/doc_en.html。注意事项写 ∙ Disclaimer、∙ Metal, ceramic, plastic package products 和 ∙ Surface mount type products，∙ 是 U+2219。技术笔记写 ∙ Si photodiode，photodiode 是单数。末页写 Information described in this material is current as of January 2023。最后一行写 Cat. No. KSPD1025E10 Jan. 2023 DN。末页没有写 Created in Japan，改印销售地址，地址写 Higashi-ku。记为约 2023 年 1 月。`;

const s2833Docs04 =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，金属、陶瓷和塑料产品注意事项 Precautions / Metal, Ceramic, Plastic products 标 290 KB/PDF。选型指南 Selection guide / Si photodiodes 标 6.9 MB/PDF，技术笔记 Technical note / Si photodiodes 标 2.8 MB/PDF。";

const s1337Resin =
  "树脂灌封那句写 The resin potting may extend a maximum of 0.1 mm above the upper surface of the package.。";

const s1336Window =
  "窗玻璃那句写 The glass window may extend a maximum of 0.2 mm above the upper surface of the cap。";

const s1226Page =
  "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 都写 Features- High UV sensitivity: QE＝75 % (λ=200 nm)- Suppressed near IR sensitivity- Low dark current- High reliability。＝ 是 U+FF1D，λ 是 U+03BB。Features 和连字符之间没有空格，连字符后面是一个空格。二级标题写 For UV to visible, precision photometry; suppressed near IR sensitivity，是一行。二级标题下面是一个只含不换行空格的 p，U+00A0。没有正文段。特性四条写在同一个 p 里，Features 是粗体，后面是 br。每条另起一行，行首是连字符，后面是一个普通空格：High UV sensitivity: QE＝75 % (λ=200 nm)、Suppressed near IR sensitivity、Low dark current、High reliability。百分号前面有空格。产品页没有写应用栏。下载标 723 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。";

const s1226Measure =
  "规格表没有类型，没有截止频率，没有窗材料，也没有上升时间的测量条件。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，Photosensitivity: λ=720 nm，Dark current: V<sub>R</sub>=10 mV，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，unless otherwise noted。λ 是 U+03BB。";

const s1227Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s1227_series_kspd1036e.pdf";

const s1227Page =
  "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。二级标题写在 span class=\"Txt__Limit\" 里，是一行：For UV to visible, precision photometry; suppressed IR sensitivity。前六只的二级标题下面是一个只含不换行空格的 p，U+00A0。没有正文段。特性写在同一个 p 里，Features 是粗体，后面是 br。每条另起一行，行首是连字符，后面是一个普通空格。产品页没有写应用栏。下载标 813 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。相关产品是另外七只 S1227，轮播从 S1227-1010BQ 排起，跳过当前型号。图注写 Si photodiode 再加型号，alt 都写 Si photodiode product photo。主图文件名带 S1337。BR 的主图文件名还带 S12915。S1337 和 S12915 是别的前缀，没有放进这一页。";

const s1227Measure =
  "规格表没有类型，没有截止频率，没有窗材料，也没有上升时间的测量条件。封装类别的值是 --。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Photosensitivity: λ=720 nm，Dark current: V<sub>R</sub>=10 mV，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，unless otherwise noted。λ 是 U+03BB。";

const s1227SheetLead =
  `手册 ${s1227Sheet}。文件名是 s1227_series_kspd1036e.pdf。目录号 KSPD1036E07。pdf 信息里的 Title 是空的。封面可见文本先写 Si photodiodes，再写 S1227 series。副题分成两行，产品页把它合成一行，中间是分号。正文写 These Si photodiodes have suppressed IR sensitivity. They are suitable for low-light-level detection in analysis and the like.。特性没有连字符：High UV sensitivity (quartz window type): QE 75 % (l=200 nm)、Suppressed IR sensitivity、Low dark current。文本层把 λ 写成拉丁字母 l，等号是 ASCII。产品页石英窗型号写成 QE＝75 % (λ=200 nm)，＝ 是 U+FF1D。应用写 Analytical equipment 和 Optical measurement equipment, etc.。产品页没有应用栏。绝对最大反向电压 5 V，八只共用。功耗栏没有。工作温度 -20 to +60 °C，贮存温度 -20 to +80 °C，° 是 U+00B0，八只共用。注 * 只标在石英窗四只后面，写 Refer to “Precautions against UV light exposure.”，引号是弯引号。Note 的 Exceeding 前面是 U+0007。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。峰值 720 nm，八只共用。λp 光灵敏度石英窗是 0.36 A/W，树脂灌封是 0.43 A/W。200 nm 这一列石英窗最小 0.10 A/W、典型 0.12 A/W，树脂灌封是横线。He-Ne 633 nm 石英窗是 0.34 A/W，树脂灌封是 0.39 A/W。暗电流条件 VR=10 mV，表里没有典型值。暗电流温度系数 1.12 times/°C，八只共用。上升时间条件 VR=0 V, RL=1 kΩ，Ω 是 U+2126。表头单位写成 µs，µ 是 U+00B5。产品页上升时间用的 μ 是 U+03BC，测量条件没有写上升时间。终端电容条件 VR=0 V, f=10 kHz。分流电阻条件 VR=10 mV，单位 GΩ。短路电流条件 100 lx。噪声等效功率文本层在 × 两边有空格，-15 没有写成上标。产品页 × 两边没有空格，-15 写成上标。光谱图号 KSPDB0094EC 给 BQ，KSPDB0307EA 给 BR，条件都写 (Typ. Ta=25 °C)。温度特性图号 KSPDB0030EB，条件 (Typ. )，Typ 和右括号之间有空格。暗电流对反向电压图号 KSPDB0096EB，条件 (Typ. Ta=25 °C)，曲线标 S1227-16BQ/BR、S1227-33BQ/BR、S1227-66BQ/BR 和 S1227-1010BQ/BR。产品页只放了光谱 jpeg 和外形图。第 3 页外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。第 4 页文本层没有这句图题。末页写 Information described in this material is current as of October, 2015，October 后面有逗号。最后一行写 Cat. No. KSPD1036E07  Oct. 2015 DN，Oct 前面有两个空格。末页没有写 Created in Japan，改印销售地址。紫外注意事项两条都以 ∙ 开头，后面是空格再加 U+0007。记为约 2015 年 10 月。`;

const s3399Page =
  "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Large area, high-speed Si PIN photodiode。二级标题下面先是一个只含不换行空格的 p，U+00A0，然后是正文段。特性三条写在同一个 p 里，Features 是粗体，前面是 br，后面也是 br。每条另起一行，行首是连字符，后面是一个普通空格。产品页没有写应用栏。下载标 597 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。主图没有图注。";

const s3399Measure =
  "规格表没有类型，没有窗材料，也没有上升时间。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，Photosensitivity: λ=780 nm，Dark current: V<sub>R</sub>=10 V，Cutoff frequency: V<sub>R</sub>=10 V，Terminal capacitance: V<sub>R</sub>=10 V, f=1 MHz，Noise equivalent power: V<sub>R</sub>=10 V, λ=λp，unless otherwise noted。λ 是 U+03BB。终端电容那一截在 f=1 MHz 后面是逗号，接着写 Noise equivalent power，没有再写 λ=λp。λ=λp 只写在噪声等效功率后面。";

const s3399SheetLead =
  `手册 ${s3071Sheet}。文件名是 s3071_etc_kpin1044e.pdf。目录号 KPIN1044E08。pdf 信息里的 Title 是空的。封面可见文本先写 Si PIN photodiodes，再写 S3071、S3072、S3399、S3883。副题是一行：Large area, high-speed Si PIN photodiodes，photodiodes 是复数。产品页把 photodiodes 写成 photodiode。正文写 The S3071, S3072, S3399 and S3883 are Si PIN photodiodes having a relatively large photosensitive area from ϕ1.5 to ϕ5.0 mm yet they offer excellent frequency response from 40 to 300 MHz. These photodiodes are suitable for FSO (free space optics) and high-speed pulsed light detection.。ϕ 是 U+03D5。FSO 和左括号之间有一个空格。产品页正文把 are 写成 is，把 they 写成 it，并写成 This photodiode，频率只写 100 MHz，FSO 和左括号之间没有空格。特性没有连字符：Photosensitive area size 下面写 S3399: ϕ3.0 mm。Cutoff frequency 下面写 S3399: 100 MHz (VR=10 V)。High reliability: TO-5/8 metal package。应用写 FSO 和 High-speed pulsed light detection。产品页没有应用栏。结构表 S3399 这一行写 (3)/K、TO-5、ϕ3.0、有效感光面积 7.0 mm2。反向电压 30 V 印在 S3399 和 S3883 中间。功耗 50 mW、工作温度 -40 to +100 °C、贮存温度 -55 to +125 °C 印在 S3072 和 S3399 中间，位置在四只的中部，° 是 U+00B0。S3071 和 S3072 已经单独成页。S3883 是别的前缀，索引是第 76 行，没有放进这一页。注 *1 写 Window material K=borosilicate glass，borosilicate 的 b 是小写。注 *2 写成 *2:，下一行 No 前面是 U+0007，接 condensation。Note 写成 Note:，下一行 Exceeding 前面是 U+0007。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。光谱范围 320 to 1000、峰值 840 nm、λp 光灵敏度 0.6 A/W、660 nm 的 0.45 A/W、780 nm 的 0.58 A/W、830 nm 的 0.6 A/W、暗电流温度系数 1.12 times/°C，印在 S3399 和 S3883 中间。表头 λ 是 U+03BB。短路电流单位 µA 的 µ 是 U+00B5。截止频率表头写 RL=50 Ω，Ω 是 U+2126。终端电容表头写 f=1 MHz。噪声等效功率条件 λ=λp。*4 写 VR=10 V，R 落在下一行。S3399 这一行短路电流 5.6 µA，暗电流典型 0.1 nA、最大 1.0 nA，截止频率 100 MHz，终端电容 20 pF，噪声等效功率 9.4 × 10-15，这些数都标 *4。噪声等效功率文本层在 × 两边有空格，× 是 U+00D7，指数没有写成上标。产品页 × 两边没有空格，指数写成上标。光谱图号 KPINB0147EB，条件 (Typ. Ta=25 °C)，曲线标 S3399, S3883 和 S3071, S3072。光灵敏度温度特性图号 KPINB0148EB。暗电流对反向电压图号 KPINB0149EA。终端电容对反向电压图号 KPINB0150EA，条件 (Typ. Ta=25 °C, f=1 MHz)。这四个图号在文本层里各又出现一次。产品页只放了光谱 jpg 和外形图。第 4 页外形文本层从 ensional outline (unit: mm) 写起，前面的 D 没有进文本层。另一行写 (S3883, mm)，前面一串是乱码。图题写 (3) S3399 和 (4) S3883。S3399 图号 KPINA0026ED，文本层又出现一次。图上 ɸ 是 U+0278，感光面写 ɸ3.0。窗玻璃那句写 The glass window may extend a maximum of 0.15 mm above the upper surface of the cap.。感光面中心到管帽中心写 -0.3≤X≤+0.3 和 -0.3≤Y≤+0.3。S3883 图号 KPINA0025ED，没有放进这一页。相关信息网址写 www.hamamatsu.com/sp/ssd/doc_en.html。注意事项写 ∙ Disclaimer 和 ∙ Metal, ceramic, plastic package products，∙ 是 U+2219。Catalog 下面写 ∙ Technical note / Si photodiodes。末页写 Information described in this material is current as of April, 2025，April 后面有逗号。最后一行写 Cat. No. KPIN1044E08 Apr. 2025 DN。末页没有写 Created in Japan，改印销售地址，地址写 Chuo-ku。记为约 2025 年 4 月。`;

const s3590Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s3590-08_etc_kpin1052e.pdf";

const s3590Page =
  "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes,Si photodiodes，逗号两边没有空格，末尾没有空格。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Large photosensitive area Si PIN photodiode，photodiode 是单数。二级标题下面是一个只含不换行空格的 p，U+00A0。没有正文段。特性写在同一个 p 里，Features 是粗体，后面是 br。每条另起一行，行首是连字符，后面是一个普通空格。产品页没有写应用栏。下载标 561 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。主图没有图注。";

const s3590Measure =
  "规格表没有类型，没有窗材料，也没有上升时间。表头 Package category 的 c 是小写。测量条件写成一行，没有 br：Ta=25 ℃，℃ 是 U+2103，Typ.，Photosensitivity: λ=λp，Dark current: V<sub>R</sub>=70 V，Cutoff frequency: V<sub>R</sub>=70 V，Terminal capacitance: V<sub>R</sub>=70 V, f=1 MHz，Noise equivalent power: V<sub>R</sub>=70 V，unless otherwise noted。λ 是 U+03BB。f 和 1 之间有空格。";

const s3590SheetLead =
  `手册 ${s3590Sheet}。文件名是 s3590-08_etc_kpin1052e.pdf。目录号 KPIN1052E12。pdf 信息里的 Title 是 Si PIN photodiodes S3590 series，photodiodes 是复数。封面可见文本先写 Si PIN photodiodes，再写 S3590 series。副题是一行：Large area Si PIN photodiodes。产品页二级标题在 area 前面加上 photosensitive，并把 photodiodes 写成 photodiode。封面没有正文段。特性行首是 U+0007：Sensitivity suitable for BGO and CsI(Tl) scintillators:，下一行写 S3590-08/-09。再一个 U+0007：Sensitivity suitable for blue scintillator (LSO, GSO, etc.):，下一行写 S3590-18/-19。下一行没有 U+0007，写 Bare chip type (unsealed): S3590-09/-19。High quantum efficiency: 后面是 U+0007，换行再写 S3590-09 (λ=540 nm) 和 S3590-19 (λ=400 nm)。后面四条没有 U+0007：Low capacitance、High-speed response、High stability、Good energy resolution。CsI(Tl) 的 l 是小写拉丁字母。产品页把 suitable 写成 matching，并把 CsI(TI) 的 I 写成大写。应用写 Scintillation detection、Hodoscopes、TOF counters、Radiation detection 和 X-ray detection。产品页没有应用栏。结构表窗材料 S3590-08 和 S3590-18 写 Epoxy resin，S3590-09 和 S3590-19 写 Unsealed。感光面积 10 × 10、耗尽层厚度 0.3 mm、反向电压 100 V、功耗 100 mW、工作温度 -20 to +60 °C、贮存温度 -20 to +80 °C，四只共用，° 是 U+00B0。反向电压表头写成 VR max，V 和 R 之间没有空格。注写成 *，星号后面是一个空格，然后是 U+0007，换行再写 No dew condensation。后面两句写 When there is a temperature difference between a product and the surrounding area in high humidity environments, dew condensation may occur on the product surface. Dew condensation may cause deterioration in characteristics and reliability.。Note 写成 Note:，冒号后面是一个空格，然后是 U+0007，换行再写 Exceeding。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。文本层在 Photosensitivity 后面单独落一个 S。表头光灵敏度写成 λ=λp、λ=420 nm、λ=480 nm、λ=540 nm，没有写 LSO、BGO 或 CsI。表头 λ 是 U+03BB。短路电流单位 µA 的 µ 是 U+00B5，条件 100 lx。暗电流温度系数的符号写成 ΔTID，Δ 是 U+0394。截止频率表头写成 Cutoff Frequency，F 是大写。终端电容表头写成 f=1MHz，1 和 M 之间没有空格，另一处写 VR=70 V。光谱范围 340 to 1100、峰值 960 nm、暗电流温度系数 1.12 times/°C、截止频率 40 MHz、终端电容 40 pF，四只共用，印在这一组中部。λp 光灵敏度 0.66 A/W、暗电流典型 2 nA、最大 6 nA、噪声等效功率 3.8 × 10-14，印在 S3590-08 和 S3590-09 中间。S3590-08 写 420 nm 0.20 A/W、480 nm 0.30 A/W、540 nm 0.36 A/W，短路电流 100 µA。S3590-09 写 0.22 A/W、0.33 A/W、0.41 A/W，短路电流 90 µA。S3590-18 这一行 λp 写 0.65 A/W，420 nm 0.28 A/W、480 nm 0.34 A/W、540 nm 0.38 A/W，短路电流 100 µA。暗电流典型 4 nA、最大 10 nA、噪声等效功率 7.6 × 10-14，印在 S3590-18 和 S3590-19 中间。S3590-19 这一行 λp 写 0.58 A/W，420 nm 0.33 A/W、480 nm 0.37 A/W、540 nm 0.4 A/W，短路电流 86 µA。噪声等效功率文本层在 × 两边有空格，× 是 U+00D7，指数没有写成上标。产品页 × 两边没有空格，指数写成上标，f 和 1 之间有空格。光谱图 S3590-08 图号 KPINB0231EC，条件 (Typ. Ta=25 °C)，QE=100%，百分号前面没有空格，文本层把这个图号又印了一次。S3590-09 图号 KPINB0263EC，QE=100 %，百分号前面有空格，文本层另有一处写成 KPINB0263E，少最后一个 C。S3590-18 图号 KPINB0223EC，QE=100 %，文本层又印了一次。S3590-19 图号 KPINB0224EC，QE=100 %，文本层另有一处只剩 KPINB0。四张图都标 Bare chip type 的是 -09 和 -19。光灵敏度温度特性图号 KPINB0093EE，条件 (Typ.)，文本层又印了一次。暗电流对反向电压图号 KPINB0232EE，条件 (Typ. Ta=25 °C)，曲线标 S3590-08/-09 和 S3590-18/-19，文本层另有一处写成 KPINB0232E。终端电容对反向电压图号 KPINB0234EE，条件 (Typ. Ta=25 °C, f=1 MHz)，曲线标 S3590-08/-09 和 S3590-18/-19，文本层又印了一次。产品页只放了光谱 jpg 和外形图。外形图先写 Dimensional outlines (unit: mm)，outlines 是复数，各只图题用单数 outline。S3590-08/-18 图号 KPINA0014EI，文本层又印了一次，图上感光面写 Photosensitive area 10 × 10，并写 Resin、Photosensitive surface、White ceramic 和 Lead。灌封那句写 The coating resin may extend a maximum of 0.1 mm beyond the upper surface of the package.。S3590-09/-19 图号 KPINA0098EG，图上感光面也写 Photosensitive area 10 × 10，并写 Photosensitive surface、White ceramic 和 Lead，文本层没有 Resin，也没有 coating resin 那句。文本层另有一处只剩 KPI。两张图的尺寸都写 14.5 +0 和 -0.5、12.7 +0 和 -0.5、1.4、1.78 ± 0.2、0.7、0.45、10、5.0 ± 0.2、1.25，± 是 U+00B1。相关信息网址写 www.hamamatsu.com/sp/ssd/doc_en.html。注意事项写 ∙ Disclaimer、∙ Metal, ceramic, plastic package products 和 ∙ Unsealed products，技术笔记写 ∙ Si photodiodes，∙ 是 U+2219。末页写 Information described in this material is current as of July 2023，July 后面没有逗号。最后一行写 Cat. No. KPIN1052E12 Jul. 2023 DN。末页没有写 Created in Japan，改印销售地址，地址写 Higashi-ku。记为约 2023 年 7 月。`;

const s3590Guide =
  `${guide}第 31 页标题写 Large-area Si PIN photodiodes。说明写 These are photosensors for high energy physics, mainly used with a scintillator being coupled.The S3590-18/19 are violet sensitivity enhanced type and the S3590-19 is an unsealed type.The S8650 is a type in which the epoxy resin surface is processed flat to improve coupling with the scintillator.。coupled. 和 The 之间没有空格，type. 和 The 之间也没有空格。文本层在 For X-ray detection 下面单独写 1 和 2。表头条件写成 (Typ.Ta=25 °C)，Typ 和 Ta 之间没有空格，° 是 U+00B0。S3590-08 窗材料写 Epoxy resin。S3590-09 窗材料写 None。S3590-18 窗材料写 Epoxy resin。S3590-19 窗材料写 None。感光面积 10 × 10、耗尽层厚度 0.3、光谱范围 340 to 1100、终端电容 40 和封装 Ceramic 印在这一组中部，落在 S3590-18 这一行。λ=960 nm 的 0.66 和暗电流 6 印在 S3590-08 和 S3590-09 中间。S3590-18 这一行 λ=960 nm 写 0.65。暗电流 10 印在 S3590-18 和 S3590-19 中间。S3590-19 这一行 λ=960 nm 写 0.58。S8650 这一行另写 0.66 和 6。这一页没有截止频率栏，也没有噪声等效功率栏。终端电容表头写成 VR=70V，70 和 V 之间没有空格，f=1 MHz，1 和 M 之间有空格。暗电流表头写成 VR=70 V，有空格。页脚页码写 31 / 46。光谱图号 KSPDB0424EA，图题方括号写 S3590-08, S3590-09, S8650，方括号内侧各有两个 U+2005。曲线标 S3590-09 和 S3590-08, S8650。另一张图号 KPINB0322EC，图题方括号写 S3590-18/-19，方括号内侧各有两个 U+2005。曲线标 S3590-18 和 S3590-19。两张图注都写 (Typ. Ta=25 ˚C)，˚ 是 U+02DA，并写 QE=100%，百分号前面没有空格。手册图号是 KPINB0231EC、KPINB0263EC、KPINB0223EC 和 KPINB0224EC。同一页还有 S8650，索引是第 113 行，手册是 s8650_kpin1061e.pdf，是别的前缀，没有放进这一页。`;

const placeS3590 =
  "手册应用写 Scintillation detection、Hodoscopes、TOF counters、Radiation detection 和 X-ray detection。这些句子对不上本站的应用标签，所以不放在应用下面。TOF counters 没有写成测量物体远近，也没有写 iTOF 或 dTOF，所以不放在技术下面。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s3590Notice =
  "锚点比 S3590-08 多一项 Notice，排在 Specifications 前面。Notice 正文写 The chip of this product is not sealed and is exposed. 下一行写 Parts such as electrodes on the chip are not protected by an enclosure or window and so require especially strict care during handling compared to ordinary products. 再下一行写 Before using this product, always read “Precautions / Unsealed products” described below.。引号是弯引号，“ 是 U+201C，” 是 U+201D。这段 p 后面多一个 </p>。Notice 下面先列未密封产品注意事项 Precautions / Unsealed products，标 373 KB/PDF。";

const s3883Measure =
  "规格表没有类型，没有窗材料，也没有上升时间。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，Photosensitivity: λ=780 nm，Dark current: V<sub>R</sub>=20 V，Cutoff frequency: V<sub>R</sub>=20 V，Terminal capacitance: V<sub>R</sub>=20 V, f=1 MHz, λ=λp，Noise equivalent power: V<sub>R</sub>=20 V, λ=λp，unless otherwise noted。λ 是 U+03BB。终端电容那一截在 f=1 MHz 后面是逗号，接着写 λ=λp。";

const s3883SheetLead =
  `手册 ${s3071Sheet}。文件名是 s3071_etc_kpin1044e.pdf。目录号 KPIN1044E08。pdf 信息里的 Title 是空的。封面可见文本先写 Si PIN photodiodes，再写 S3071、S3072、S3399、S3883。副题是一行：Large area, high-speed Si PIN photodiodes，photodiodes 是复数。产品页把 photodiodes 写成 photodiode。正文写 The S3071, S3072, S3399 and S3883 are Si PIN photodiodes having a relatively large photosensitive area from ϕ1.5 to ϕ5.0 mm yet they offer excellent frequency response from 40 to 300 MHz. These photodiodes are suitable for FSO (free space optics) and high-speed pulsed light detection.。ϕ 是 U+03D5。FSO 和左括号之间有一个空格。产品页正文把 are 写成 is，把 they 写成 it，并写成 This photodiode，频率只写 300 MHz，FSO 和左括号之间没有空格。特性没有连字符：Photosensitive area size 下面写 S3883: ϕ1.5 mm。Cutoff frequency 下面写 S3883: 300 MHz (VR=20 V)。High reliability: TO-5/8 metal package。应用写 FSO 和 High-speed pulsed light detection。产品页没有应用栏。结构表 S3883 这一行写 (4)/K、ϕ1.5、有效感光面积 1.7 mm2。封装格没有词。TO-5 印在 S3399 这一行。反向电压 30 V 印在 S3399 和 S3883 中间。功耗 50 mW、工作温度 -40 to +100 °C、贮存温度 -55 to +125 °C 印在 S3072 和 S3399 中间，位置在四只的中部，° 是 U+00B0。S3071、S3072 和 S3399 已经单独成页。注 *1 写 Window material K=borosilicate glass，borosilicate 的 b 是小写。注 *2 写成 *2:，下一行 No 前面是 U+0007，接 condensation。Note 写成 Note:，下一行 Exceeding 前面是 U+0007。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。光谱范围 320 to 1000、峰值 840 nm、λp 光灵敏度 0.6 A/W、660 nm 的 0.45 A/W、780 nm 的 0.58 A/W、830 nm 的 0.6 A/W、暗电流温度系数 1.12 times/°C，印在 S3399 和 S3883 中间。表头 λ 是 U+03BB。短路电流单位 µA 的 µ 是 U+00B5。截止频率表头写 RL=50 Ω，Ω 是 U+2126。终端电容表头写 f=1 MHz。噪声等效功率条件 λ=λp。*5 写 VR=20 V。S3883 这一行短路电流 1.4 µA。暗电流典型 0.05 nA、最大 1.0 nA，星号数字 5 落到下一行。截止频率写成 300* 5，终端电容写成 6* 5，星号和 5 之间有空格。噪声等效功率写成 6.7 × 10-15 *5，× 是 U+00D7，指数没有写成上标，*5 前面有空格。这些数都标 *5。产品页 × 两边没有空格，指数写成上标。光谱图号 KPINB0147EB，条件 (Typ. Ta=25 °C)，曲线标 S3399, S3883 和 S3071, S3072。光灵敏度温度特性图号 KPINB0148EB，条件 (Typ.)，曲线同样标这两组。暗电流对反向电压图号 KPINB0149EA，条件 (Typ. Ta=25 °C)，曲线里有 S3883。终端电容对反向电压图号 KPINB0150EA，条件 (Typ. Ta=25 °C, f=1 MHz)，曲线里有 S3883。这四个图号在文本层里各又出现一次。产品页只放了光谱 jpg 和外形图。第 4 页外形文本层从 ensional outline (unit: mm) 写起，前面的 D 没有进文本层。另一行写 (S3883, mm)，前面一串是乱码。图题写 (3) S3399 和 (4) S3883。S3883 图号 KPINA0025ED，文本层又出现一次。图上 ɸ 是 U+0278，感光面写 ɸ1.5。窗玻璃那句写 The glass window may extend a maximum of 0.15 mm above the upper surface of the cap.。感光面中心到管帽中心写 -0.3≤X≤+0.3 和 -0.3≤Y≤+0.3。相关信息网址写 www.hamamatsu.com/sp/ssd/doc_en.html。注意事项写 ∙ Disclaimer 和 ∙ Metal, ceramic, plastic package products，∙ 是 U+2219。Catalog 下面写 ∙ Technical note / Si photodiodes。末页写 Information described in this material is current as of April, 2025，April 后面有逗号。最后一行写 Cat. No. KPIN1044E08 Apr. 2025 DN。末页没有写 Created in Japan，改印销售地址，地址写 Chuo-ku。记为约 2025 年 4 月。`;

const s3994Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s3994-01_kpin1057e.pdf";

const s3994Page =
  "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 都把 less 和 susceptible 接上，handling. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格：Features-Thin package (1.4 mm max.)-High sensitivity: 0.25 A/W typ. (λ=400 nm)-Large photosensitive area: 10 × 10 mm。λ 是 U+03BB，× 是 U+00D7。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Si PIN photodiode for optical power meters。二级标题下面先是一个只含不换行空格的 p，U+00A0，然后是正文段。特性三条写在另一个 p 里，这个 p 以 br 开头。Features 是粗体，后面也是 br。每条另起一行，行首是连字符，后面是一个普通空格：Thin package (1.4 mm max.)、High sensitivity: 0.25 A/W typ. (λ=400 nm)、Large photosensitive area: 10 × 10 mm。产品页没有写应用栏。下载标 286 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。主图没有图注。页面没有相关产品轮播。";

const s3994Measure =
  "规格表没有类型，没有窗材料，没有上升时间，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，Photosensitivity: λ=λp，Dark current: V<sub>R</sub>==30 V，等号写成两个，Cutoff frequency: V<sub>R</sub>=30 V，Terminal capacitance: V<sub>R</sub>=30 V, f=1 MHz，unless otherwise noted。λ 是 U+03BB。f 和 1 之间有空格。";

const s3994SheetLead =
  `手册 ${s3994Sheet}。文件名是 s3994-01_kpin1057e.pdf。目录号 KPIN1057E03。pdf 信息里的 Title 是 Si PIN photodiode S3994-01。封面可见文本先写 Si PIN photodiode，再写 S3994-01。副题是一行：Si PIN photodiode for optical power meters。产品页二级标题也是这一句。正文写 The S3994-01 is a Si PIN photodiode designed for optical power meters. The flat glass used as the light input window is less susceptible to scratches than resin windows, allowing easy handling.。less 在行末，下一行才写 susceptible，中间没有连字符。特性没有连字符：Thin package (1.4 mm max.)、High sensitivity: 0.25 A/W typ. (λ=400 nm)、Large photosensitive area: 10 × 10 mm。应用写 Optical power meters。产品页没有应用栏。绝对最大额定值表头写 Absolute maximum ratings (Ta=25 °C)，没有 Typ.。反向电压 VR max 50 V。工作温度 -20 to +60 °C。贮存温度 -20 to +80 °C。° 是 U+00B0。电特性表头写 Electrical and optical characteristics (Ta=25 °C)，没有 Typ.，也没有 unless otherwise noted。光谱范围 320 to 1100 nm。峰值 960 nm。表头 λ 是 U+03BB。光灵敏度 λ=400 nm 最小 0.20 A/W、典型 0.25 A/W，λ=λp 最小 0.54 A/W、典型 0.65 A/W。暗电流条件 VR=30 V，典型 3 nA、最大 10 nA。终端电容条件 VR=30 V, f=1 MHz，典型 40 pF，1 和 M 之间有空格。截止频率条件 VR=30 V, RL=50 Ω，下一行写 -3 dB，典型 20 MHz。Ω 是 U+03A9。光谱图号 KPINB0198EA，条件 (Typ. Ta=25 °C)。暗电流对反向电压图号 KPINB0199EA，条件 (Typ. Ta=25 °C)。终端电容对反向电压图号 KPINB0200EA，条件 (Typ. Ta=25 °C)。这三个图号各只出现一次。产品页只放了光谱 jpg 和外形图。外形图题写 Dimensional outline (unit: mm)，outline 是单数。图号 KPINA0078EA。图上写 15.0 ± 0.5、11.6 ± 0.2、1.4 max.、10.0、10.5、11.0、1.0、(4.0)、(6.0)、0.7，并写 Glass、Ceramic、Resin、Lead、Photosensitive area、Photosensitive surface、Soldering、Red 和 White。± 是 U+00B1。相关信息网址没有出现。末页没有写 Created in Japan，改印销售地址，地址写 Higashi-ku。末页写 Information described in this material is current as of January, 2012，January 后面有逗号。最后一行写 Cat. No. KPIN1057E03 Jan. 2012 DN。记为约 2012 年 1 月。`;

const placeS3994 =
  "手册应用写 Optical power meters。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s4707Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s4707-01_kpin1070e.pdf";

const s4707Page =
  "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 都写 Features-Clear plastic package: 4.5 × 5.5 mm-4-pin DIP type-Photosensitive area: 2.4 × 2.8 mm。Features 和连字符之间没有空格，连字符后面也没有空格。× 是 U+00D7，两边有空格。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Si PIN photodiode for general photometry。二级标题下面是一个只含不换行空格的 p，U+00A0。没有正文段。特性三条写在同一个 p 里，Features 是粗体，后面是 br。每条另起一行，行首是连字符，后面是一个普通空格：Clear plastic package: 4.5 × 5.5 mm、4-pin DIP type、Photosensitive area: 2.4 × 2.8 mm。产品页没有写应用栏。下载标 377 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。当前面包屑的 aria-label 写 Si PIN photodiode S4707-01。主图 alt 写 Si photodiode product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。";

const s4707Measure =
  "规格表没有类型，没有窗材料，没有上升时间，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Photosensitivity: λ=960 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=10 V，Cutoff frequency: V<sub>R</sub>=10 V，Terminal capacitance: V<sub>R</sub>=10 V, f=1 MHz，unless otherwise noted。1 和 M 之间有空格。";

const s4707SheetLead =
  `手册 ${s4707Sheet}。文件名是 s4707-01_kpin1070e.pdf。目录号 KPIN1070E03。pdf 信息里的 Title 是 Si PIN photodiode S4707-01。封面可见文本先写 Si PIN photodiode，再写 S4707-01。副题是一行：Si PIN photodiode for general photometry。产品页二级标题也是这一句。封面没有正文段。特性没有连字符：Clear plastic package: 4.5 × 5.5 mm、4-pin DIP type、Active area: 2.35 × 2.75 mm。× 是 U+00D7，两边有空格。产品页把 Active area 写成 Photosensitive area，并把 2.35 × 2.75 mm 写成 2.4 × 2.8 mm。应用写 Optical switch, etc.。产品页没有应用栏。绝对最大额定值表头写 Absolute maximum ratings (Ta=25 °C)，没有 Typ.。反向电压 VR max 20 V。工作温度 -25 to +85 °C。贮存温度 -40 to +100 °C。° 是 U+00B0。Note 写成 Note:，冒号后面是一个普通空格，再接 U+0007，然后接 Exceeding the absolute maximum ratings even momentarily may cause a drop in product quality. Always be sure to use the product within the absolute maximum ratings.。电特性表头写 Electrical and optical characteristics (Ta=25 °C)，没有 Typ.，也没有 unless otherwise noted。光谱范围 320 to 1100 nm。峰值 960 nm。表头 λ 是 U+03BB。光灵敏度条件 λ=λp，最小 0.5 A/W，典型 0.6 A/W。短路电流条件 100 lx, 2856 K，典型 6.6 µA，µ 是 U+00B5。暗电流条件 VR=10 V，典型 0.08 nA，最大 5 nA。截止频率条件分成两行：VR=10 V, RL=50 Ω，下一行写 -3 dB, λ=780 nm，典型 20 MHz。Ω 是 U+2126。终端电容条件 VR=10 V, f=1 MHz，典型 14 pF，最大 30 pF，1 和 M 之间有空格。光谱图题写 Spectral response，图号 KPINB0299EB，文本层出现两次。条件 (Typ. Ta=25 °C)。图上写 QE=100%，百分号前面没有空格。暗电流对反向电压图题写 Dark current vs. reverse voltage，图号 KPINB0300EB，文本层另有一处写成 KPINB0。条件 (Typ. Ta=25 °C)。终端电容对反向电压图题写 Terminal capacitance vs. reverse voltage，图号 KPINB0301EB，文本层出现两次。同一页还写 Terminal capacitance vs. reverse voltage (S4707-01)。条件 (Typ. Ta=25 °C)。产品页只放了光谱 jpg 和外形图。外形图题写 Dimensional outline (unit: mm)，outline 是单数。图号 KPINA0099EC，文本层出现两次。文本层还有一行写成 tline (S4707-01, unit: mm)。图上写 4.6 ± 0.2，旁边写 (Including burr)，I 是大写。另一处写 5.6 ± 0.2，旁边写 (including burr)，i 是小写。还写 5.4*、5.5*、4.5*、5.75 ± 0.2、2.54、0.7、1.0、2.0、(2 ×) 10°、(2 ×) 3°、(2 ×) 5°、(4 ×) 0.5、(4 ×) 0.6、(4 ×) 0.25、(4 ×) 7.5 ± 5° 和 (4 ×) 4.5 ± 0.4。± 是 U+00B1。图上写 Photosensitive surface、Anode、Cathode、NC，Cathode 写了两次。公差写 Tolerance unless otherwise noted: ±0.1, ±2°。下一行写 Shaded area indicates burr.。位置精度写 Chip position accuracy with respect to the package dimensions marked *，下一行写 X, Y≤±0.2, θ≤±2°。≤ 是 U+2264，θ 是 U+03B8。相关信息网址写 www.hamamatsu.com/sp/ssd/doc_en.html。注意事项写 ∙ Disclaimer 和 ∙ Precautions / Metal, ceramic, plastic package products，∙ 是 U+2219。Catalogs 下面写 ∙ Technical note / Si photodiodes。末页写 Information described in this material is current as of April 2026，April 后面没有逗号。右侧写 Cat. No. KPIN1070E03，下一行写 Apr. 2026 DN，再下一行写 Created in Japan。末页还写 Visit our website for product and contact information. 和 www.hamamatsu.com。记为约 2026 年 4 月。`;

const placeS4707 =
  "手册应用写 Optical switch, etc.。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s4797Page =
  "产品页没有写发布日期。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 都写 Features-Visible to near IR range (Suppressed IR sensitivity type)。Features 和连字符之间没有空格，连字符后面也没有空格。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Si Photodiode molded into clear plastic package，Photodiode 的 P 是大写。二级标题下面是一个只含不换行空格的 p，U+00A0。没有正文段。特性一条写在同一个 p 里，Features 是粗体，后面是 br。这一条另起一行，行首是连字符，后面是一个普通空格：Visible to near IR range (Suppressed IR sensitivity type)。产品页没有写应用栏。下载标 678 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。当前面包屑的 aria-label 写 Si photodiode S4797-01。主图 alt 写 Si photodiode product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。";

const s4797Measure =
  "规格表没有类型，没有截止频率，没有窗材料，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，Photosensitivity: λ=λp，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=1 V，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，unless otherwise noted。测量条件没有写上升时间。";

const s4797Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，金属、陶瓷和塑料产品注意事项 Precautions / Metal, Ceramic, Plastic products 标 290 KB/PDF。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，技术笔记 Technical note / Si photodiodes 标 2.8 MB/PDF。";

const s5106Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s5106_etc_kpin1033e.pdf";

const s5106Page =
  "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 都把 instruments. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。Packing 后面的空格是 U+3000，Tray 和 Reel 前面也是 U+3000。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Chip carrier package for surface mount。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。特性五条写在同一个 p 里，这个 p 以 br 开头。Features 是粗体，后面是 br。前四条另起一行，行首是连字符，后面是一个普通空格。第五条写 Packing，下一行是 Tray: S5106，再下一行是 Reel: S5106-10。产品页没有写应用栏。下载标 870 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。当前面包屑的 aria-label 写 Si PIN photodiode S5106。主图 alt 写 Si photodiode product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。";

const s5106Measure =
  "规格表没有类型，没有窗材料，也没有上升时间。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，Photosensitivity: λ=λp，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>==10 V，等号写成两个，Cutoff frequency: V<sub>R</sub>=10 V，Terminal capacitance: V<sub>R</sub>=10 V, f=1 MHz，Noise equivalent power: V<sub>R</sub>=10 V, λ=λp，unless otherwise noted。1 和 M 之间有空格。";

const s5106Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，表面贴装产品注意事项 Precautions / Surface mount type products 标 407 KB/PDF。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，技术笔记 Technical note / Si photodiodes 标 2.8 MB/PDF。";

const s5106SheetLead =
  `手册 ${s5106Sheet}。文件名是 s5106_etc_kpin1033e.pdf。目录号 KPIN1033E14。封面可见文本写 Si PIN photodiodes，再写 S5106/S5107/S7509/S7510 series。副题是一行：Surface mountable,  high-speed response Si PIN photodiodes，逗号后面有两个空格。产品页二级标题写成 Chip carrier package for surface mount。正文写 The S5106, S5107, S7509, and S7510 are Si PIN photodiodes sealed in surface mountable chip carrier packages. They can be mounted using solder reflow, which facilitates automation. Since the photosensitive area is large, they are suitable for FSO (free space optics) and other applications that require a wide field of view. In addition, they can be used in a wide variety of applications including POS, measurements, and analysis.。产品页只写 The S5106 is，把 surface mountable chip carrier 写成 chip carrier packages suitable for surface mount using automated solder reflow techniques，并把 wide field of view 写成 wide field-of-view angle。产品页应用写成 POS scanners, power meters and analytical instruments。手册特性没有连字符：Surface mount type ceramic chip carrier package、Compatible with lead-free solder reflow、High sensitivity, high-speed response。包装写成 Tray: S5106, S5107, S7509, S7510 和 Reel: S5106-10, S5107-10, S7509-10, S7510-10。应用写 FSO、Laser radars、Power meters 和 Barcode readers。产品页没有应用栏。结构表感光面积 S5106/-10 写 5 × 5 mm，窗材料 Silicone resin，封装 Ceramic，四只共用。绝对最大额定值反向电压 30 V、功耗 50 mW、工作温度 -40 to +100 °C、贮存温度 -40 to +125 °C、焊接温度 260 (3 times)，四只共用，° 是 U+00B0。注 *1 写 No dew condensation。注 *2 写 Reflow soldering, JEDEC J-STD-020 MSL 3, see P.9。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。光谱范围 320 to 1100 nm、峰值 960 nm、λp 光灵敏度 0.72 A/W、660 nm 0.45 A/W、780 nm 0.57 A/W、830 nm 0.62 A/W，印在四只前面。表头 λ 是 U+03BB。S5106/-10 这一行短路电流 27 µA，暗电流典型 0.4 nA、最大 5 nA，截止频率 20 MHz，终端电容 40 pF，噪声等效功率 1.6 × 10-14。µ 是 U+00B5。暗电流条件 VR=10 V。截止频率条件 RL=50 Ω，Ω 是 U+2126，VR=10 V。终端电容条件 f=1 MHz，VR=10 V。噪声等效功率条件 VR=10 V, λ=λp。文本层在 × 两边有空格，指数没有写成上标。产品页 × 两边没有空格，指数写成上标。暗电流温度系数 1.15 times/°C，四只共用。S5107、S7509 和 S7510 是别的前缀，索引是第 82 行和更后面，没有放进这一页。S5106-10 是卷带包装，索引没有单独一行。光谱图号 KPINB0165EB。产品页文件名是 kpinb0165eb.svg，字母是小写。外形图先写 Dimensional outlines (unit: mm)，outlines 是复数。S5106/-10 图上写 8.80 ± 0.2，± 是 U+00B1，并写 (4 ×) R0.3、Photosensitive area、Index mark、Photosensitive surface、Silicone resin 和 (10 ×) 0.6。手册图号是 KPINA0002EF。产品页资源名是 KPINA0002EG.svg，最后一个字母是 G，不是 F。末页写 Information described in this material is current as of December 2024。最后一行写 Cat. No. KPIN1033E14 Dec. 2024 DN。末页没有写 Created in Japan，改印销售地址，地址写 Chuo-ku。记为约 2024 年 12 月。`;

const s5107Page =
  "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 都把 instruments. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。Packing 后面的空格是 U+3000，Tray 和 Reel 前面也是 U+3000。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Chip carrier package for surface mount。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。特性五条写在同一个 p 里，这个 p 以 br 开头。Features 是粗体，后面是 br。前四条另起一行，行首是连字符，后面是一个普通空格。第五条写 Packing，下一行是 Tray: S5107，再下一行是 Reel: S5107-10。产品页没有写应用栏。下载标 870 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。当前面包屑的 aria-label 写 Si PIN photodiode S5107。主图 alt 写 Si photodiode product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。";

const s5107SheetLead =
  `手册仍是 ${s5106Sheet}。文件名是 s5106_etc_kpin1033e.pdf。目录号 KPIN1033E14。封面把 S5107 和 S5106、S7509、S7510 写在同一系列。副题逗号后面有两个空格。产品页正文写成 The S5107 is，package 是单数，并把 large photosensitive area 写成 large active area。手册结构表感光面积 S5107/-10 写 10 × 10 mm。这一行短路电流 110 µA，暗电流典型 0.9 nA、最大 10 nA，截止频率 10 MHz，终端电容 150 pF，噪声等效功率 2.4 × 10-14。µ 是 U+00B5。光谱范围、峰值和四档光灵敏度仍印在四只前面。暗电流温度系数 1.15 times/°C，反向电压 30 V、功耗 50 mW、工作温度 -40 to +100 °C、贮存温度 -40 to +125 °C、焊接温度 260 (3 times)，四只共用。注 *2 仍写 JEDEC J-STD-020 MSL 3。S5106 已经单独成页。S7509 和 S7510 是别的前缀，没有放进这一页。S5107-10 是卷带包装，索引没有单独一行。外形图题写 S5107/-10。图上写 14.5 ± 0.2，± 是 U+00B1，并写 (4 ×) R0.3、Photosensitive area、Photosensitive surface、Silicone resin、1.27 和 (10 ×) 1.2。图上写 Burrs shall protrude no more than 0.3 mm on any side of package.，写了两次。手册图号是 KPINA0013ED。产品页资源名也是 KPINA0013ED.svg。末页仍写 current as of December 2024，Cat. No. KPIN1033E14 Dec. 2024 DN，地址写 Chuo-ku。记为约 2024 年 12 月。`;

const s5627Page =
  "产品页没有写发布日期。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 都写 Features-Visible range (Filterless type)。Features 和连字符之间没有空格，连字符后面也没有空格。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Photodiode molded into clear plastic package，Photodiode 的 P 是大写，没有写 Si。二级标题下面是一个只含不换行空格的 p，U+00A0。没有正文段。特性一条写在同一个 p 里，Features 是粗体，后面是 br。这一条另起一行，行首是连字符，后面是一个普通空格：Visible range (Filterless type)。产品页没有写应用栏。下载标 678 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。当前面包屑的 aria-label 写 Si photodiode S5627-01。主图 alt 写 Si photodiode product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。";

const s5627Measure =
  "规格表没有类型，没有截止频率，没有窗材料，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Photosensitivity: λ=λp，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=1 V，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，unless otherwise noted。Typ. 写在 Ta 前面。测量条件没有写上升时间。";

const s5627Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，金属、陶瓷和塑料产品注意事项 Precautions / Metal, Ceramic, Plastic products 标 290 KB/PDF。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，技术笔记 Technical note / Si photodiodes 标 2.8 MB/PDF。";

const s5627SheetLead =
  `手册 ${s2833Sheet}。文件名是 s5627-01_etc_kspd1025e.pdf。目录号 KSPD1025E10。封面先写 S5627-01。特性写 S5627-01: Visible range (Filterless type)。结构表第一行是 S5627-01，外形 (1)，感光面积 1.3 × 1.3 mm，有效感光面积 1.6 mm2。DIP type 印在 S6931-01 和 S4797-01 中间，这一只落在这一组里。反向电压 10 V、工作温度 -25 to +85 °C、贮存温度 -40 to +100 °C 印在六只中间。产品页写成光谱范围 320 to 840 nm、峰值 540 nm、光灵敏度 0.3 A/W、暗电流 50 pA、上升时间 2 μs、终端电容 700 pF。手册光谱范围分成 320 to 840、320 to 1000、320 to 1100 三组，峰值栏里有 540、720 和 960。外形图题写 (1) S5627-01。图上写 4.1 ± 0.2，旁边写 (Including burr)，并写 5.2 ± 0.2、10°、0.25、5° 和 7.5 ± 5°。± 是 U+00B1。图上写 Photosensitive area 和 Photosensitive surface。手册图号是 KSPDA0119EC，出现两次。产品页资源名也是 KSPDA0119EC.svg。末页写 current as of January 2023，Cat. No. KSPD1025E10 Jan. 2023 DN，地址写 Higashi-ku。记为约 2023 年 1 月。`;

const s5821Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s5821_series_kpin1010e.pdf";

const s5821Page =
  "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 都把 cost. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：High performance, high reliability Si PIN photodiode。二级标题下面是正文段。特性四条写在同一个 p 里，Features 是粗体，后面是 br。每条另起一行，行首是连字符，后面是一个普通空格：High-speed response、Wide spectral response、Low dark current、Low terminal capacitance。产品页没有写应用栏。下载标 563 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。";

const s5821Measure =
  "规格表没有类型，没有窗材料，也没有上升时间。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Photosensitivity: λ=780 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=10 V，Cutoff frequency: V<sub>R</sub>=10 V，Terminal capacitance: V<sub>R</sub>=10 V, f=1 MHz，Noise equivalent power: V<sub>R</sub>=10 V, λ=λp，unless otherwise noted。1 和 M 之间有空格。";

const s5821Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，金属、陶瓷和塑料产品注意事项 Precautions / Metal, Ceramic, Plastic products 标 290 KB/PDF。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，技术笔记 Technical note / Si photodiodes 标 2.8 MB/PDF。";

const placeS5821 =
  "手册应用写 Optical switches、Automobile optical sensors 和 General photometry。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s5821SheetLead =
  `手册 ${s5821Sheet}。文件名是 s5821_series_kpin1010e.pdf。目录号 KPIN1010E03。封面写 Si PIN photodiodes，再写 S5821 series。副题在行末拆成 photo- 再接 diodes。正文写 The S5821 series is。产品页把 series 换成具体型号。手册特性写 Wide spectral response range。产品页特性没有 range。应用写 Optical switches、Automobile optical sensors 和 General photometry。结构表按 S5821、S5821-01、S5821-02、S5821-03 排。感光面积都是 ϕ1.2 mm，有效感光面积 1.1 mm2，封装 TO-18。窗材料注写 K: borosilicate glass, L: lens type borosilicate glass，borosilicate 的 b 是小写。S5821 和 S5821-02 是 K，S5821-01 和 S5821-03 是 L。反向电压 20 V、功耗 50 mW、工作温度 -40 to +100 °C、贮存温度 -55 to +125 °C，四只共用。电特性光谱范围 320 to 1100 nm、峰值 960 nm、λp 0.6 A/W、660 nm 0.45 A/W、780 nm 0.52 A/W、830 nm 0.55 A/W，印在型号前面。短路电流 S5821 和 S5821-02 是 1.1 μA，S5821-01 和 S5821-03 是 12 μA。暗电流典型 0.05 nA、最大 2 nA，温度系数 1.15 times/°C，截止频率 25 MHz，终端电容 3 pF，噪声等效功率 6.7 × 10-15，四只共用。文本层在 × 两边有空格，指数没有写成上标。产品页 × 两边没有空格，指数写成上标。末页写 Information described in this material is current as of September 2017。最后一行写 Cat. No. KPIN1010E03 Sep. 2017 DN。地址写 Higashi-ku。记为约 2017 年 9 月。`;

const s5971Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s5971_etc_kpin1025e.pdf";

const s5971Page =
  "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 都把 photometry. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格，R 没有下标。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：High-speed response (100 MHz)。二级标题下面是正文段。特性三条写在同一个 p 里，Features 是粗体，后面是 br。每条另起一行，行首是连字符，后面是一个普通空格。第一条的 R 写成下标：High-speed response: 100 MHz (V<sub>R</sub>=10 V)、Low price、High reliability。产品页没有写应用栏。下载标 864 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。当前面包屑的 aria-label 写 Si PIN photodiode S5971。主图 alt 写 Si PIN photodiode  S5971 product photo，photodiode 和型号之间有两个空格。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。";

const s5971Measure =
  "规格表没有类型，没有窗材料，也没有上升时间。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Photosensitivity: λ=780 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=10 V，Cutoff frequency: V<sub>R</sub>=10 V，Terminal capacitance: V<sub>R</sub>=10 V, f=1 MHz，Noise equivalent power: V<sub>R</sub>=10 V, λ=λp，unless otherwise noted。1 和 M 之间有空格。";

const s5971Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，金属、陶瓷和塑料产品注意事项 Precautions / Metal, Ceramic, Plastic products 标 290 KB/PDF。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，技术笔记 Technical note / Si photodiodes 标 2.8 MB/PDF。";

const placeS5971 =
  "手册应用写 Optical fiber communications、High-speed photometry，以及只写在 S5973-02 后面的 Violet laser detection。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s5971SheetLead =
  `手册 ${s5971Sheet}。文件名是 s5971_etc_kpin1025e.pdf。目录号 KPIN1025E10。正文写 The S5971, S5972 and S5973 series are。产品页只写 The S5971 is，仍把 making them 的 them 留着。特性写 S5971 : 100 MHz (VR=10 V)。结构表第一行是 S5971，窗材料 K，硼硅玻璃，封装 TO-18，感光面积第一行，有效感光面积 1.1 mm2。注 *1 写 Window material K: borosilicate glass, L: lens type borosilicate glass，borosilicate 的 b 是小写。电特性这一行短路电流 1.0 µA，暗电流典型 0.07 nA、最大 1 nA，条件标 *3，注 *3 写 VR=10 V。截止频率 0.1 GHz，终端电容 3 pF，也标 *3。噪声等效功率 7.4 × 10-15，文本层在 × 两边有空格，指数没有写成上标。产品页 × 两边没有空格，指数写成上标。暗电流温度系数 1.15 times/°C。S5972、S5973、S5973-01 和 S5973-02 是别的前缀，没有放进这一页。末页写 Information described in this material is current as of November, 2019，November 后面有逗号。最后一行写 Cat. No. KPIN1025E10 Nov. 2019 DN。地址写 Higashi-ku。记为约 2019 年 11 月。`;

const s5972Page =
  "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 都把 photometry. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格，R 没有下标。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：High-speed response (500 MHz)。二级标题下面是正文段。特性三条写在同一个 p 里，Features 是粗体，后面是 br。每条另起一行，行首是连字符，后面是一个普通空格。第一条的 R 写成下标：High-speed response: 500 MHz (V<sub>R</sub>=10 V)、Low price、High reliability。产品页没有写应用栏。下载标 864 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。当前面包屑的 aria-label 写 Si PIN photodiode S5972。主图 alt 写 S5972 product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。";

const s5972SheetLead =
  `手册仍是 ${s5971Sheet}。特性写 S5972 : 500 MHz (VR=10 V)。结构表第二行是 S5972。感光面积文本层写成 f0.8，产品页写成 φ0.8 mm。有效感光面积 0.5 mm2。窗材料三行写成 ①/K、②/L、③/K，没有把 L 单独标在 S5972 这一行。电特性这一行短路电流 0.42 µA，暗电流典型 0.01 nA、最大 0.5 nA，条件标 *3，注 *3 写 VR=10 V。截止频率 0.5 GHz，终端电容 3 pF，也标 *3。噪声等效功率 3.1 × 10-15。S5971 已经单独成页。S5973、S5973-01 和 S5973-02 是别的前缀，没有放进这一页。末页仍是 November, 2019，Cat. No. KPIN1025E10 Nov. 2019 DN。记为约 2019 年 11 月。`;

const s5973Page =
  "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 都把 photometry. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格，R 没有下标。型号区 class 含 Type--Migration。二级标题下面是正文段。特性写在同一个 p 里，Features 是粗体，后面是 br。每条另起一行，行首是连字符，后面是一个普通空格。产品页没有写应用栏。下载标 864 KB/PDF。面包屑里的 Si photodiodes 末尾没有空格。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。";

const s5973SheetLead =
  `手册仍是 ${s5971Sheet}。引言写 The S5973 series includes a mini-lens type (S5973-01) that can be efficiently coupled to an optical fiber and a violet sensitivity enhanced type (S5973-02) ideal for violet laser detection.。特性写 S5973 series: 1 GHz (VR=3.3 V)，并写 S5973-02: 0.3 A/W, QE=91 % (λ=410 nm)，百分号前面有空格。结构表感光面积文本层写成 f0.4，有效感光面积 0.12 mm2。注 *4 写 VR=3.3 V。截止频率 1 GHz、终端电容 1.6 pF 标 *4。暗电流典型 0.001 nA、最大 0.1 nA 也标 *4。噪声等效功率 1.1 × 10-15 标 *4，1.9 × 10-15 标 *2 和 *4。注 *2 写 λ=410 nm。S5971 和 S5972 已经单独成页。末页仍是 November, 2019。记为约 2019 年 11 月。`;

const s6036Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s6036_series_kpin1078e.pdf";

const s6036Measure =
  "规格表没有类型，没有噪声等效功率，也没有上升时间。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Photosensitivity: λ=960 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=12 V，Cutoff frequency: V<sub>R</sub>=12 V，Terminal capacitance: V<sub>R</sub>=12 V, f=1 MHz，unless otherwise noted。1 和 M 之间有空格。";

const s6036Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，金属、陶瓷和塑料产品注意事项 Precautions / Metal, Ceramic, Plastic products 标 290 KB/PDF。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，技术笔记 Technical note / Si photodiodes 标 2.8 MB/PDF。";

const placeS6036 =
  "手册应用写 FSO (free space optics)、Optical communications、Optical data link、High-speed optical measurement、Optical switches 和 Laser radars。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s6036SheetLead =
  `手册 ${s6036Sheet}。文件名是 s6036_series_kpin1078e.pdf。目录号写成 KSPD1078E03，和文件名里的 kpin 不一样。封面写 Si PIN photodiode，photodiode 是单数，再写 S6036 series。副题是 ϕ7 mm lens plastic package。正文写 The S6036 series is Si PIN photodiode molded into a plastic package with a ϕ7 mm lens. Two types are available: S6036 of clear plastic package and S6036-01 of visible-cut package.。特性写 High-speed response: 25 MHz Typ.，Typ 的 T 是大写。产品页写成 typ.，t 是小写。应用写 FSO (free space optics)、Optical communications、Optical data link、High-speed optical measurement、Optical switches 和 Laser radars。绝对最大额定值反向电压 20 V，工作温度 -25 to +85 °C，贮存温度 -40 to +100 °C，两只共用。S6036 典型光谱范围 320 to 1100 nm，峰值 960 nm，光灵敏度 0.56 A/W，短路电流 30 μA，暗电流典型 0.1 nA、最大 10 nA，截止频率 25 MHz，终端电容 15 pF，半角 ±25°。S6036-01 典型光谱范围 760 to 1100 nm，峰值仍是 960 nm，光灵敏度 0.56 A/W，短路电流 17 μA，暗电流和截止频率、终端电容、半角与 S6036 相同。末页写 Information described in this material is current as of April 2020。最后一行写 Cat. No. KSPD1078E03 Apr. 2020 DN。记为约 2020 年 4 月。`;

const s6775Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s2506-02_etc_kpin1048e.pdf";

const s6775Measure =
  "规格表没有类型，没有窗材料，也没有上升时间。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Photosensitivity: λ=780 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=10 V，Cutoff frequency: V<sub>R</sub>=10 V，Terminal capacitance: V<sub>R</sub>=10 V, f=1 MHz，Noise equivalent power: V<sub>R</sub>=10 V, λ=λp，unless otherwise noted。1 和 M 之间有空格。";

const placeS6775 =
  "手册应用写 FSO (free space optics)、Optical switches 和 Laser radar, etc.。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s6775SheetLead =
  `手册 ${s6775Sheet}。文件名是 s2506-02_etc_kpin1048e.pdf。目录号 KPIN1048E12。正文写 S2506/S6775 series and S6967 are Si PIN photodiodes with large active areas, molded into a clear or visible-cut plastic SIP。特性写 S6775, S6967: visible to near infrared range，S6775-01, S6967-01: visible-cut。感光面积 S6775/S6967 series 写 5.5 × 4.8 mm，有效感光面积 26.4 mm2。封装 Plastic。反向电压 20 V，六只共用。短路电流按 S2506-02、S2506-04、S6775、S6775-01、S6967、S6967-01 排，S6775 是 30 µA，S6775-01 是 21 µA。注 *2 写 VR=10 V。截止频率 15 MHz、终端电容 40 pF、暗电流最大 10 nA 标 *2。噪声等效功率 1.8 × 10-14 和 1.9 × 10-14 也标 *2。S2506 已经单独成页。S6967 是别的前缀，没有放进这一页。末页写 Information described in this material is current as of May 2024。最后一行写 Cat. No. KPIN1048E12 May 2024 DN。地址写 Chuo-ku。记为约 2024 年 5 月。`;

const s6801Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s6801_etc_kpin1046e.pdf";

const s6801Measure =
  "规格表没有类型，没有噪声等效功率，也没有上升时间。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Photosensitivity: λ=960 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=10 V，Cutoff frequency: V<sub>R</sub>=10 V，Terminal capacitance: V<sub>R</sub>=10 V, f=1 MHz，unless otherwise noted。1 和 M 之间有空格。";

const placeS6801 =
  "手册应用写 Spatial light transmission、Optical communication、Optical data link、High-speed optical measurement、Optical switch 和 Laser radar。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s6801SheetLead =
  `手册 ${s6801Sheet}。文件名是 s6801_etc_kpin1046e.pdf。目录号 KPIN1046E05。正文写 The S6801/S6968 series is a Si PIN photodiode molded into a plastic package with a ϕ14 mm lens. Four types are provided, S6801, S6968 with a clear plastic package and S6801-01, S6968-01 with a visible-cut package.。特性写 High sensitivity (S6801, S6968): 0.63 A/W (λ=850 nm)，Directivity: 35 °，度和数字之间有空格。产品页写成 35°，没有空格，° 是 U+00B0。感光面积 ϕ14 mm，有效感光面积 150 mm2。封装 Plastic。反向电压 20 V，工作温度 -25 to +85 °C，贮存温度 -40 to +100 °C，四只共用。光谱范围按 S6801、S6801-01、S6968、S6968-01 写成 320 to 1100、700 to 1100、320 to 1060、700 to 1060。典型光灵敏度按这个顺序是 0.63、0.55、0.63、0.55 A/W。S6968 是别的前缀，没有放进这一页。末页写 Information described in this material is current as of May 2022。最后一行写 Cat. No. KPIN1046E05 May 2022 DN。地址写 Higashi-ku。记为约 2022 年 5 月。`;

const s6967Measure =
  "规格表没有类型，没有窗材料，也没有上升时间。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Photosensitivity: λ=900 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=10 V，Cutoff frequency: V<sub>R</sub>=10 V，Terminal capacitance: V<sub>R</sub>=10 V, f=1 MHz，Noise equivalent power: V<sub>R</sub>=10 V, λ=λp，unless otherwise noted。1 和 M 之间有空格。";

const s6967SheetLead =
  `手册仍是 ${s6775Sheet}。特性把 S6967 和 S6775 写成 visible to near infrared range，把 S6967-01 和 S6775-01 写成 visible-cut。感光面积仍是 5.5 × 4.8 mm，有效感光面积 26.4 mm2。短路电流按型号顺序，S6967 是 26 µA，S6967-01 是 18 µA。产品页截止频率 50 MHz、终端电容 50 pF、暗电流最大 5000 pA、噪声等效功率 2.0×10<sup>-14</sup>。手册噪声等效功率里有 2.0 × 10-14，标 *2。S6775 已经单独成页。末页仍是 May 2024，Cat. No. KPIN1048E12。记为约 2024 年 5 月。`;

const s6968SheetLead =
  `手册仍是 ${s6801Sheet}。特性写 High-speed response (S6968 series): 50 MHz typ. (VR=10 V, λ=850 nm)，λ 是 U+03BB。电特性表 S6968 这一行写光谱范围 320 to 1060 nm，光灵敏度最小 0.57、典型 0.63 A/W，条件是 λ=850 nm，短路电流最小 83、典型 104 µA。S6968-01 这一行写光谱范围 700 to 1060 nm，光灵敏度最小 0.5、典型 0.55 A/W，短路电流最小 57、典型 72 µA。峰值 920 nm、暗电流典型 0.5 nA、最大 5 nA、截止频率最小 30 MHz、典型 50 MHz、终端电容典型 50 pF、最大 100 pF，都印在这两行中间。温度系数 1.15 times/°C 和半角 ±35 印在四只中间。° 是 U+00B0，± 是 U+00B1。单位写 (degree)。光谱图号是 KPINB0214EB。S6801 已经单独成页。末页仍是 May 2022，Cat. No. KPIN1046E05。记为约 2022 年 5 月。`;

const s7478Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s7478_kpin1034e.pdf";

const s7478Measure =
  "规格表没有类型，没有窗材料，没有上升时间，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，Typ.，℃ 是 U+2103，顺序是先温度再 Typ.，Photosensitivity: λ=λp，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=10 V，Cutoff frequency: V<sub>R</sub>=10 V，Terminal capacitance: V<sub>R</sub>=10 V, f=1 MHz，unless otherwise noted。1 和 M 之间有空格。测量条件没有写截止频率的负载和波长。";

const placeS7478 =
  "手册应用写 Automobile sensor，括号写成 ( Vehicle，V 前面有一个空格，后面是 Vehicle and traffic information system、laser radar、front window frost sensor、rain sensor，另外写 FSO (free space optics)。索引 productExp 写 bar code scanners、optical switches 和 spaial light transmission，spaial 少了一个 t。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s7478SheetLead =
  `手册 ${s7478Sheet}。文件名是 s7478_kpin1034e.pdf。目录号 KPIN1034E07。正文写 The S7478 series are PIN photodiodes having a large photosensitive area and surface mount flat package with leads. There are two same products in different packing types; the S7478 is reel packing and the S7478-02DS is stick packing.。特性写 Surface mount plastic package: 9 × 9.6 × 1.5t mm，t 不是上标。产品页可见特性写成 Small plastic package，并把 t 写成上标。感光面积 5 × 5 mm，窗材料 Silicone resin。包装 S7478 是 Reel，S7478-02DS 是 Stick。反向电压 20 V，工作温度 -25 to +85 °C，贮存温度 -40 to +100 °C，焊接温度 240 (two times) °C，两只共用。注 *1 写 No dew condensation。注 *2 写 Reflow soldering, IPC/JEDEC J-STD-020 MSL 5a, see P.4。电特性表没有按型号分成两列。光谱范围典型 320 to 1100 nm，峰值 960 nm，光灵敏度最小 0.6、典型 0.72 A/W，条件 λ=λp。短路电流典型 26 µA，µ 是 U+00B5，条件 100 lx, 2856 K。暗电流典型 0.4 nA、最大 5 nA，条件 VR=10 V。温度系数 1.14 times/°C。截止频率最小 10 MHz、典型 20 MHz，条件 VR=10 V, RL=50 Ω，Ω 是 U+2126，下一行写 -3 dB, λ=780 nm。终端电容典型 40 pF、最大 60 pF。光谱图号 KPINB0190EB，暗电流图号 KPINB0191EA，终端电容图号 KPINB0192EA。外形图号 KPINA0062EB。卷带只写在 S7478 下面，标题写成 Enbossed tape，少了一个 m。卷盘直径 ɸ254 mm，ɸ 是 U+0278，轴径 ɸ100 mm，带宽 24 mm，材料 PS，静电特性 Conductive，数量 1000 pcs/reel。没有写 S7478-02DS 的管装数量。末页写 Information described in this material is current as of November 2025。最后一行写 Cat. No. KPIN1034E07 Nov. 2025 DN，并写 Created in Japan。记为约 2025 年 11 月。`;

const s7509SheetLead =
  `手册仍是 ${s5106Sheet}。结构表 S7509/-10 这一行感光面积写 2 × 10 mm，× 是 U+00D7。窗材料 Silicone resin，封装 Ceramic，四只共用。这一行短路电流 22 µA，暗电流典型 0.5 nA、最大 5 nA，截止频率 20 MHz，终端电容 40 pF，噪声等效功率 1.7 × 10-14。µ 是 U+00B5。光谱范围 320 to 1100 nm、峰值 960 nm、λp 光灵敏度 0.72 A/W、660 nm 0.45 A/W、780 nm 0.57 A/W、830 nm 0.62 A/W，仍印在四只前面。暗电流温度系数 1.15 times/°C，反向电压 30 V、功耗 50 mW、工作温度 -40 to +100 °C、贮存温度 -40 to +125 °C、焊接温度 260 (3 times)，四只共用。托盘数量写 S5106, S7509: 100 pcs max./tray。卷带 S7509-10 的卷盘外径 ϕ254 mm，ϕ 是 U+03D5，轴径 ϕ100 mm，带宽 24 mm。S7509-10 是卷带包装，索引没有单独一行。外形图题写 S7509/-10。图上写 (4 ×) R0.25、Photosensitive area、Photosensitive surface、Silicone resin 和 (18 ×) 0.6。图上写 Burrs shall protrude no more than 0.3 mm on any side of package.。手册图号是 KPINA0055EB。产品页资源名是 KPINA0055EC.svg，最后一个字母是 C，不是 B。S5106 和 S5107 已经单独成页。S7510 是别的前缀，没有放进这一页。末页仍写 current as of December 2024，Cat. No. KPIN1033E14 Dec. 2024 DN，地址写 Chuo-ku。记为约 2024 年 12 月。`;

const s7510SheetLead =
  `手册仍是 ${s5106Sheet}。结构表 S7510/-10 这一行感光面积写 6 × 11 mm，× 是 U+00D7。窗材料 Silicone resin，封装 Ceramic，四只共用。这一行短路电流 72 µA，暗电流典型 1.0 nA、最大 10 nA，截止频率 15 MHz，终端电容 80 pF，噪声等效功率 2.5 × 10-14。µ 是 U+00B5。光谱范围、峰值和四档光灵敏度仍印在四只前面。暗电流温度系数 1.15 times/°C，反向电压 30 V、功耗 50 mW、工作温度 -40 to +100 °C、贮存温度 -40 to +125 °C、焊接温度 260 (3 times)，四只共用。托盘数量写 S5107, S7510: 50 pcs max./tray。卷带 S7510-10 的卷盘外径 ϕ254 mm，ϕ 是 U+03D5，轴径 ϕ100 mm，带宽 24 mm。S7510-10 是卷带包装，索引没有单独一行。外形图题写 S7510/-10。图上写 14.8 ± 0.2，± 是 U+00B1，并写 (4 ×) R0.3、Photosensitive area、Photosensitive surface、Silicone resin 和 (16 ×) 0.6。图上写 Burrs shall protrude no more than 0.3 mm on any side of package.。手册图号是 KPINA0056EB。产品页资源名是 KPINA0056EC.svg，最后一个字母是 C，不是 B。S5106、S5107 和 S7509 已经单独成页。末页仍写 current as of December 2024，Cat. No. KPIN1033E14 Dec. 2024 DN，地址写 Chuo-ku。记为约 2024 年 12 月。`;

const s8193Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s8193_kspd1042e.pdf";

const placeS8193 =
  "手册应用写 X-ray analysis、X-ray detection。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。电特性里的光谱范围是没有闪烁体时的一条灵敏度范围，不是按波段成像，所以不放在技术下面。";

const s8193SheetLead =
  `手册 ${s8193Sheet}。文件名是 s8193_kspd1042e.pdf。目录号 KSPD1042E03。封面写 Si photodiode，再写 S8193。副题是 Detector for X-ray monitors。特性没有连字符：High sensitivity, high reliability photodiode with ceramic scintillator、High X-ray sensitivity: 1.8 times that of CWO、Less afterglow than CsI: <0.1%/3 ms, <0.01%/30 ms、Unlike CsI, has no deliquescence。% 前面没有空格。应用写 X-ray analysis、X-ray detection。绝对最大额定值表头写 (Ta=25 °C)，° 前面有空格。反向电压 5 V，工作温度 -10 to +60 °C，贮存温度 -20 to +70 °C。电特性表头写 Electrical and optical characteristics (without scintillator, Ta=25°C)，° 前面没有空格。光谱范围典型 190 to 1000 nm，峰值 720 nm。光灵敏度 λ=500 nm 典型 0.26 A/W，λ=λp 典型 0.5 A/W。暗电流典型 2 pA、最大 50 pA，条件 VR=10 mV。终端电容典型 950 pF，条件 VR=0 V, f=10 kHz。X 射线灵敏度标题写 X-ray sensitivity (reference value, tube current: 1.0 mA, aluminum filter: t=6 mm, distance=830 mm)。120 keV 典型 30 nA。注写 Depends on equipment and measurement conditions。暗电流图号 KSPDB0362EA，终端电容图号 KSPDB0153EA。外形图题写 Dimensional outline (unit: mm)。图上写 10.1 ± 0.1、9.2 ± 0.3、7.4 ± 0.2、Ceramic scintillator 8.9、t=1.3、Photosensitive surface、Anode terminal mark 和 Lead。± 是 U+00B1。手册图号是 KSPDB0129EB。产品页资源名是 KSPDA0129EB.svg，A 和 B 对调了一位。末页写 Information described in this material is current as of September 2016。最后一行写 Cat. No. KSPD1042E03 Sep. 2016 DN。地址写 Higashi-ku。记为约 2016 年 9 月。`;

const s8385Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s8385_etc_kpin1064e.pdf";

const s8385Measure =
  "规格表没有类型，没有窗材料，也没有上升时间。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，顺序是先温度再 Typ.，Photosensitivity: λ=780 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=5 V，Cutoff frequency: V<sub>R</sub>=5 V，Terminal capacitance: V<sub>R</sub>=5 V, f=1 MHz, λ=λp，Noise equivalent power: λ=λp，unless otherwise noted。1 和 M 之间有空格。终端电容的条件里还写了 λ=λp。";

const placeS8385 =
  "手册应用写 Barcode scanners、FSO、Optical switches 和 Laser radar, etc.。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s8385SheetLead =
  `手册 ${s8385Sheet}。文件名是 s8385_etc_kpin1064e.pdf。目录号 KPIN1064E07。正文写 The S8385/S8729 series is a family of large area Si PIN photodiodes molded into a miniature plastic SIP package (75% smaller in cubic volume than conventional types). Also available are lead forming types that save space when mounted on a PC board.。特性写 Small plastic package: 4 × 4.8 × 1.8 t mm，t 两边有空格，不是上标。High sensitivity, high-speed response，speed 前面有连字符。产品页写成 high speed，没有连字符。光谱分成 S8385, S8729, S8729-10: for visible to infrared range (λ=320 to 1100 nm) 和 S8729-04: for infrared (λ=760 to 1100 nm)。感光面积 S8385: 2 × 2 mm，S8729 series: 2 × 3.3 mm。结构表 S8385 这一行有效感光面积 4 mm2，封装 Plastic。外形栏是私用区字符 U+F0C0。反向电压 20 V、功耗 50 mW、工作温度 -25 to +85 °C、贮存温度 -40 to +100 °C，四只共用。注写成 Note)，括号不是冒号。电特性表 S8385 这一行：光谱范围 320 to 1100 nm，λp 光灵敏度 0.56 A/W，660 nm 0.4 A/W，780 nm 0.48 A/W，830 nm 0.5 A/W，短路电流 4.2 µA，µ 是 U+00B5，暗电流典型 0.1 nA、最大 1.0 nA，终端电容 12 pF，噪声等效功率 1.0 × 10-14。峰值 960 nm、温度系数 1.15 times/°C、截止频率 25 MHz 各印了一格，四只共用。截止频率条件 VR=5 V，λ=780 nm，RL=50 Ω，Ω 是 U+03A9，-3 dB。S8729 是别的前缀，没有放进这一页。光谱图号 KPINB0271EC。产品页资源名是 KPINB0271EB.svg，最后一个字母是 B，不是 C。暗电流图号 KPINB0273EB，终端电容图号 KPINB0272EB。指向性图 S8385 的图号是 KPINB0404EA。外形图题写 S8385, S8729, S8729-04。图注写 Standard packing: stick (50 pcs/stick)，并写 Tolerance unless otherwise noted: ±0.1, ±2°，X, Y≤±0.2, θ≤±2°。手册图号是 KPINA0090EC。产品页资源名是 KPINA0090EB.svg，最后一个字母是 B，不是 C。末页写 Information described in this material is current as of April 2019。最后一行写 Cat. No. KPIN1064E07 Apr. 2019 DN。地址写 Higashi-ku。记为约 2019 年 4 月。`;

const s8552Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s8552_s8553_kspd1050e.pdf";

const s8552Measure =
  "规格表没有峰值，没有截止频率，没有窗材料，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Typ. 写在 Ta 前面，Photosensitivity: λ=193 nm，λ 是 U+03BB，冒号后面有一个空格，unless otherwise noted。测量条件没有写暗电流、上升时间和终端电容。";

const placeS8552 =
  "手册应用写 Vacuum UV monitor 和 Excimer laser monitor。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s8552SheetLead =
  `手册 ${s8552Sheet}。文件名是 s8552_s8553_kspd1050e.pdf。目录号 KSPD1050E04。正文写 The S8552 and S8553 photodiodes have sensitivity in the vacuum UV region. They are specially suitable for excimer laser (ArF: 193 nm, KrF: 248 nm) monitoring. Their design optimized for use in the VUV region provides improved stability in sensitivity for VUV light irradiation compared to previous products.。特性写 Improved reliability for excimer lasers (ArF: 193 nm, KrF: 248 nm)。感光面积 S8552: 10 × 10 mm，S8553: 18 × 18 mm。无窗封装 S8552: 16.5 × 15.0 mm ceramic package，S8553: 25.5 × 25.5 mm ceramic package。应用写 Vacuum UV monitor、Excimer laser monitor。绝对最大额定值表头写 (Ta=25 °C, unless otherwise noted)，° 前面有空格。反向电压 5 V，工作温度 -20 to +60 °C，贮存温度 -55 to +80 °C，两只共用。注 * 写 No dew condensation。电特性表头写 (Ta=25 °C)。S8552 这一列：光谱范围典型 190 to 1000 nm，光灵敏度条件 λ=193 nm，最小 45、典型 60 mA/W，暗电流条件 VR=10 mV，典型 0.05 nA、最大 1.0 nA，终端电容条件 VR=0 V, f=10 kHz，典型 4.0 nF，上升时间条件 VR=0 V, RL=1 kΩ，Ω 是 U+03A9，10 to 90%，典型 9 µs，µ 是 U+00B5。S8553 是别的前缀，没有放进这一页。光谱响应图号 KSPDB0357EA。短波放大图号 KSPDB0358EA，图注 (Typ. Ta=25 ˚C)，˚ 是 U+02DA。真空紫外照射图号 KSPDB0359EA，条件写成 [Typ. Ta=25 °C, ArF excimer laser, 0.1 mJ/cm2/pulse, f=100 Hz, λ=193 nm, pulse width=15 ns (FWHM)]。外形图题写 S8552。图上写 16.5 ± 0.2、Photosensitive area 10 × 10、15.1 ± 0.3、12.5 ± 0.2、Anode terminal mark 和 ɸ0.5 lead，ɸ 是 U+0278，± 是 U+00B1。左图是这一只，图号是 KSPDA0143EA。产品页资源名是 KSPDA0144.svg，没有 EA，和右图 S8553 的图号 KSPDA0144EA 更接近。末页写 Information described in this material is current as of June, 2023。June 后面有逗号。最后一行写 Cat. No. KSPD1050E04 Jun. 2023 DN。地址写 Higashi-ku。记为约 2023 年 6 月。`;

const s8553SheetLead =
  `手册仍是 ${s8552Sheet}。电特性表 S8553 这一列：光谱范围典型 190 to 1000 nm，光灵敏度条件 λ=193 nm，最小 45、典型 60 mA/W，暗电流条件 VR=10 mV，典型 0.1 nA、最大 5.0 nA，终端电容条件 VR=0 V, f=10 kHz，典型 8.0 nF，上升时间条件 VR=0 V, RL=1 kΩ，10 to 90%，典型 18 µs。感光面积 18 × 18 mm。无窗封装 25.5 × 25.5 mm ceramic package。右图是这一只，图号是 KSPDA0144EA。图上写 25.5，旁边是 +0 和 -0.6，并写 18.0、Photosensitive area 18 × 18、White ceramic 和 ɸ0.45 lead，ɸ 是 U+0278。S8552 已经单独成页。末页仍是 June, 2023，Cat. No. KSPD1050E04。记为约 2023 年 6 月。`;

const s8559Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s8559_kspd1051e.pdf";

const placeS8559 =
  "手册应用写 X-ray detection、X-ray monitors。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。电特性里的光谱范围是没有闪烁体时的一条灵敏度范围，不是按波段成像，所以不放在技术下面。";

const s8559SheetLead =
  `手册 ${s8559Sheet}。文件名是 s8559_kspd1051e.pdf。目录号 KSPD1051E06。页眉写 Si photodiode，再写 S8559。特性写 Si photodiode coupled to low cost CsI scintillator、Ideal for detection of X-ray energy below 100 keV。应用写 X-ray detection、X-ray monitors。绝对最大额定值表头写 (Ta=25 °C)，° 前面有空格。反向电压符号写成 VR Max.，Max 的 M 是大写，后面有句点，数值 5 V。工作温度 -10 to +60 °C，贮存温度 -20 to +70 °C。电特性表头写 Electrical and optical characteristics (without scintillator, Ta=25 °C)，° 前面有空格。光谱范围典型 190 to 1000 nm，峰值 720 nm。光灵敏度栏写成 Photo sensitivity，两个词。条件 λ=500 nm，典型 0.26 A/W。暗电流条件 VR=10 mV，典型 2 pA、最大 50 pA。终端电容条件 VR=0 V, f=10 kHz，典型 950 pF。X 射线灵敏度标题写 X-ray sensitivity (reference value, tube current: 1.0 mA, aluminum filter: t=6 mm, distance=830 mm)。120 kV 典型 52 nA。注写成 Note) Depends on equipment and measurement conditions.，括号不是冒号。注意事项写 Avoid storing or using S8559 at high humidity because CsI scintillator has deliquescence.。暗电流图号 KSPDB0362EA，终端电容图号 KSPDB0153EB。外形图题写 Dimensional outline (unit: mm)。图上写 10.1 ± 0.1、CsI (Tl) 8.9、t=3.0、Photosensitive surface、9.2 ± 0.3、7.4 ± 0.2、Anode terminal mark 和 Lead。± 是 U+00B1。手册图号是 KSPDA0145EC。末页写 Information described in this material is current as of October 2026。最后一行写 Cat. No.  KSPD1051E06，No. 和目录号之间有两个空格，下一行写 Oct. 2026 DN，并写 Created in Japan。记为约 2026 年 10 月。`;

const s8650Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s8650_kpin1061e.pdf";

const s8650Measure =
  "规格表没有类型，没有窗材料，也没有上升时间。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，顺序是先温度再 Typ.，Photosensitivity: λ=λp，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=70 V，Cutoff frequency: V<sub>R</sub>=70 V，Terminal capacitance: V<sub>R</sub>=70 V, f=1 MHz，Noise equivalent power: V<sub>R</sub>=70 V, λ=λp，unless otherwise noted。1 和 M 之间有空格。";

const placeS8650 =
  "手册应用写 Scintillation X-ray detectors、Calorimeters, etc.。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s8650SheetLead =
  `手册 ${s8650Sheet}。文件名是 s8650_kpin1061e.pdf。目录号 KPIN1061E04。封面写 Si PIN photodiode，再写 S8650。副题是 Flat surface ideal for bonding to scintillator。正文里的 flat 被拆开，ﬂ 是 U+FB02，后面有一个空格再接 at。平坦度 ±5 μm，± 是 U+00B1，μ 是 U+03BC。特性写 Flat epoxy coating surface ideal for bonding to scintillator、Flatness: ±5 μm、Photosensitive area: 10 × 10 mm。应用写 Scintillation X-ray detectors、Calorimeters, etc.。绝对最大额定值表头写 (Ta=25 °C)，° 前面有空格。反向电压符号写成 VR Max.，Max 的 M 是大写，后面有句点，数值 100 V。工作温度 -20 to +60 °C，贮存温度 -20 to +80 °C。电特性表头写 (Ta=25 °C)。光谱范围典型 340 to 1100 nm，峰值 960 nm。光灵敏度 λ=λp 典型 0.66 A/W，BGO: λ=480 nm 典型 0.30 A/W，CsI (Tl): λ=540 nm 典型 0.37 A/W。暗电流条件 VR=70 V，典型 2 nA、最大 6 nA。截止频率典型 40 MHz，条件 λ=780 nm, VR=70 V，RL=50 Ω，Ω 是 U+03A9，-3 dB。终端电容典型 40 pF，条件 VR=70 V, f=1 MHz。噪声等效功率典型 3.8 × 10-14，条件 VR=70 V, λ=λp。光谱图号 KPINB0231EC，暗电流图号 KPINB0255EB，终端电容图号 KPINB0256EB。外形图题写 Dimensional outline (unit: mm, tolerance unless otherwise noted: ±0.2)。图上写 Photosensitive area 10 × 10、Resin、White ceramic、Lead、0.45、1.25，并写 Epoxy resin flatness: ±5 µm，µ 是 U+00B5。手册图号是 KPINA0088EB。产品页资源名也是 KPINA0088EB.svg。末页写 Information described in this material is current as of April, 2012。April 后面有逗号。最后一行写 Cat. No. KPIN1061E04  Apr. 2012 DN，E04 和 Apr 之间有两个空格。地址写 Higashi-ku。记为约 2012 年 4 月。`;

const s8729SheetLead =
  `手册仍是 ${s8385Sheet}。特性写 S8729 series: 2 × 3.3 mm，并写 Lead forming type also available (S8729-10)。光谱分成 S8385, S8729, S8729-10: for visible to infrared range (λ=320 to 1100 nm) 和 S8729-04: for infrared (λ=760 to 1100 nm)。结构表把 2 × 3.3 mm 和有效感光面积 6.6 mm2 印在 S8729-04 这一行。电特性表 S8729 和 S8729-10 这两行相同：光谱范围 320 to 1100 nm，λp 光灵敏度 0.7 A/W，660 nm 0.45 A/W，780 nm 0.55 A/W，830 nm 0.6 A/W，短路电流 7.5 µA，噪声等效功率 1.1 × 10-14。S8729-04 这一行：光谱范围 760 to 1100 nm，λp 光灵敏度 0.68 A/W，660 nm 和 780 nm 是短横，830 nm 0.52 A/W，短路电流 5 µA，暗电流典型 0.2 nA、最大 2.0 nA，终端电容 16 pF，噪声等效功率 1.2 × 10-14。暗电流和终端电容没有再印在另外两行。峰值 960 nm、温度系数 1.15 times/°C、截止频率 25 MHz 印在一行，四只共用。S8385 已经单独成页。外形图题写 S8385, S8729, S8729-04，手册图号是 KPINA0090EC。S8729-10 另有外形图，图号 KPINA0091EC。末页仍是 April 2019，Cat. No. KPIN1064E07。记为约 2019 年 4 月。`;

const s8745Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s8745-01_etc_kspd1065e.pdf";

const s8745Measure =
  "规格表没有类型，没有光灵敏度，没有暗电流，没有上升时间，也没有截止频率。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Typ. 写在 Ta 前面，V<sub>CC</sub>=±15 V，± 是 U+00B1，R<sub>L</sub>=1 MΩ，Ω 是 U+03A9，Photosensitivity:  λ=λp，冒号后面有两个空格，λ 是 U+03BB，Noise equivalent power: λ=λp, f=10 Hz，unless otherwise noted。";

const placeS8745 =
  "手册应用写 Spectrophotometry、Optical measurement equipment。产品页正文写 analytical equipment 和 measurement equipment。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s8745SheetLead =
  `手册 ${s8745Sheet}。文件名是 s8745-01_etc_kspd1065e.pdf。目录号 KSPD1065E05。正文写 The S8745-01 and S8746-01 are low-noise sensors consisting of Si photodiode, op amp, feedback resistance and capacitance, all integrated into a small package。S8745-01 和 S8746-01 写成 ultraviolet to near infrared，S8745-06 写成 visible to near infrared。特性把 operational 写成 operatonal，少了一个 i。产品页写成 operational。特性写 Built-in Rf=1 GΩ and Cf=5 pF，并写 Highly resistance to EMC noise。结构表感光面积 2.4 × 2.4 mm、封装 TO-5 印在 S8745-01 和 S8745-06 中间。窗材料 S8745-01 是 Quartz glass，S8745-06 是 Borosilicate glass。绝对最大额定值没有反向电压，写的是运放电源电压 Vcc ±20 V。功耗 500 mW，工作温度 -20 to +60 °C，贮存温度 -30 to +80 °C，三只共用。电特性表头写 (Typ. Ta=25 °C, Vcc=±15 V, RL=1 MΩ, unless otherwise noted)，Ω 是 U+2126。S8745-01 光谱范围 190 to 1100 nm，S8745-06 是 340 to 1100 nm。峰值 960 nm 印在三只中间。反馈电阻 1 GΩ、反馈电容 5 pF 各印了一格。光灵敏度单位是 V/nW。λ=λp 这一行 S8745-01 是 0.52，S8745-06 是 0.6。λ=200 nm 这一行 S8745-01 是 0.12，S8745-06 是短横。噪声等效功率单位是 fW/Hz<sup>1/2</sup>。λ=λp, f=10 Hz 这一行 S8745-01 是 11，S8745-06 是 8。输出失调电压 S8745-01 是 ±4 mV，S8745-06 是 ±2 mV。截止频率 -3 dB 印成 32 Hz。S8746-01 是别的前缀，没有放进这一页。光谱图号 KSPDB0232EB。外形图题写 S8745-01/-06，图号 KSPDA0158EB。A 栏 S8745-01 写 0，S8745-06 写 0.3 max.。末页写 Information described in this material is current as of May 2022。最后一行写 Cat. No. KSPD1065E05  May 2022 DN，E05 和 May 之间有两个空格。地址写 Higashi-ku。记为约 2022 年 5 月。`;

const s8746SheetLead =
  `手册仍是 ${s8745Sheet}。结构表 S8746-01 这一列感光面积 5.8 × 5.8 mm，封装 TO-8，窗材料 Quartz glass。光谱范围 190 to 1100 nm。光灵敏度 λ=200 nm 是 0.12 V/nW，λ=λp 是 0.52 V/nW。噪声等效功率 λ=λp, f=10 Hz 是 15 fW/Hz<sup>1/2</sup>。输出失调电压 ±4 mV。峰值 960 nm、反馈电阻 1 GΩ、反馈电容 5 pF、截止频率 32 Hz 仍是三只共用的格子。外形图在右图，题写 S8746-01。图上写 ɸ15.2 ± 0.3、ɸ14.0 ± 0.2、Window、ɸ10.0 ± 0.2、10.16 ± 0.2 和 5.08 ± 0.2，ɸ 是 U+0278。手册图号是 KSPDA0159EA。产品页资源名也是 KSPDA0159EA.svg。S8745 已经单独成页。末页仍是 May 2022，Cat. No. KSPD1065E05。记为约 2022 年 5 月。`;

const s9055Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s9055_series_kpin1065e.pdf";

const s9055Measure =
  "规格表没有类型，没有噪声等效功率，也没有上升时间。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，顺序是先温度再 Typ.，Photosensitivity: λ=850 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=2 V，Cutoff frequency: V<sub>R</sub>=2 V，Terminal capacitance: V<sub>R</sub>=2 V, f=1 MHz，unless otherwise noted。1 和 M 之间有空格。";

const placeS9055 =
  "手册应用写 Optical fiber communications、High-speed measurement system、Optical inter-connection。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s9055SheetLead =
  `手册 ${s9055Sheet}。文件名是 s9055_series_kpin1065e.pdf。目录号 KPIN1065E05。封面写 Si PIN photodiodes，是复数，再写 S9055 series。副题分成两行：Flat response characteristics up to high frequency，下一行只有 bands。正文写 The S9055 series Si PIN photodiodes deliver a high-speed response exceeding 1 GHz at low bias voltage (VR=2 V)。amplifiers 被拆开，ﬁ 是 U+FB01，后面有一个空格再接 ers。产品页写成 trans-impedance，中间有连字符。特性写 S9055: 1.5 GHz (VR=2 V, -3 dB)，S9055-01: 2 GHz (VR=2 V, -3 dB)。电容 S9055: 0.8 pF (VR=2 V)，S9055-01: 0.5 pF (VR=2 V)。平坦度写成 Frequency flatness: -0.5 dB max. (VR=2 V, λ=830 nm, f=100 MHz)。电特性表的平坦度条件写成 VR=2 V, λ=850 nm，再写 f=100 MHz，两只最大都是 -0.5 dB。感光面积 S9055 是 ϕ0.2 mm，S9055-01 是 ϕ0.1 mm，ϕ 是 U+03D5。产品页写成 φ，φ 是 U+03C6。反向电压 20 V、工作温度 -40 to +100 °C、贮存温度 -55 to +125 °C，两只共用。光谱范围都是 320 to 1000 nm，峰值都是 700 nm。光灵敏度条件 λ=850 nm，最小 0.2 A/W、典型 0.25 A/W。暗电流条件 VR=2 V，典型 1 pA、最大 100 pA。终端电容 S9055 典型 0.8 pF、最大 1.2 pF，S9055-01 典型 0.5 pF、最大 0.75 pF。截止频率 S9055 最小 1.0 GHz、典型 1.5 GHz，S9055-01 最小 1.5 GHz、典型 2 GHz。条件 VR=2 V, RL=25 Ω，Ω 是 U+03A9，-3 dB。外形图号 KPINA0071EB。产品页资源名也是 KPINA0071EB.svg。末页写 Information described in this material is current as of September 2017。最后一行写 Cat. No. KPIN1065E05  Sep. 2017 DN，E05 和 Sep 之间有两个空格。地址写 Higashi-ku。记为约 2017 年 9 月。`;

const s9119Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s9119-01_kpin1094e.pdf";

const s9119Measure =
  "规格表没有类型，没有噪声等效功率，也没有上升时间。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，顺序是先温度再 Typ.，Photosensitivity: λ=870 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=10 V，Cutoff frequency: V<sub>R</sub>=10 V, R<sub>L</sub>=50 Ω，Ω 是 U+03A9，λ=830 nm, -3 dB，Terminal capacitance: V<sub>R</sub>=10 V, f=1 MHz，unless otherwise noted。1 和 M 之间有空格。";

const placeS9119 =
  "手册应用写 Optical switchs、Optical measurement equipment。switchs 少了一个 e。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s9119SheetLead =
  `手册 ${s9119Sheet}。文件名是 s9119-01_kpin1094e.pdf。目录号 KPIN1094E02。正文和产品页第一句相同。特性四条与产品页相同。应用写成 Optical switchs，少了一个 e，另一条是 Optical measurement equipment。结构表感光面积 0.88 × 0.88 mm，封装 TO-18，窗材料 Epoxy resin。反向电压 30 V。工作温度 -30 to +85 °C，贮存温度 -30 to +100 °C，条件都写 No dew condensation。光谱范围典型 320 to 1060 nm，峰值 920 nm。光灵敏度条件 λ=870 nm，典型 0.63 A/W。短路电流条件 2856 K, 100 lx，最小 1.2 µA、典型 1.8 µA，µ 是 U+00B5。暗电流条件 VR=10 V，典型 0.01 nA、最大 1 nA。温度系数符号写成 ∆TID，∆ 是 U+2206，典型 1.15 times/°C。截止频率典型 80 MHz，条件 VR=10 V, RL=50 Ω，Ω 是 U+2126，λ=830 nm, -3 dB。终端电容典型 5 pF，条件 VR=10 V, f=1 MHz。光谱图号 KPINB0446EA。产品页资源名是 kpinb0446ea.svg，字母是小写。外形图题写 Dimensional outline (unit: mm)。图上写 ϕ5.4 ± 0.1、ϕ4.2 ± 0.1、Photosensitive area 0.88 × 0.88、Epoxy resin、Photosensitive surface 和 ϕ0.45 Lead，ϕ 是 U+03D5。图注写 Distance from photosensitivity area center to base center，photosensitivity 不是 photosensitive，并写 -0.12≤X≤+0.12、-0.12≤Y≤+0.12，≤ 是 U+2264。手册图号是 KPINA0126EB。产品页资源名是 KPINA0126.svg，没有 EB。包装写 Bagged (polyethylene bag) 1000 pcs max./bag。焊接温度写成 260 ℃ max. (10 s or less, once)，℃ 是 U+2103。末页写 Information described in this material is current as of December 2025。最后一行写 Cat. No. KPIN1094E02，下一行写 Dec. 2025 DN，并写 Created in Japan。记为约 2025 年 12 月。`;

const s9195Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s9195_kpin1068e.pdf";

const s9195Measure =
  "规格表没有类型，也没有上升时间。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，顺序是先温度再 Typ.，Photosensitivity: λ=405 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=10 V，Cutoff frequency: V<sub>R</sub>=10 V, λ=405 nm，Terminal capacitance: V<sub>R</sub>=10 V, f=1 MHz，Noise equivalent power: V<sub>R</sub>=10 V, λ=λp，unless otherwise noted。1 和 M 之间有空格。";

const placeS9195 =
  "手册应用写 Violet-laser detection and monitor。这句话对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s9195SheetLead =
  `手册 ${s9195Sheet}。文件名是 s9195_kpin1068e.pdf。目录号 KPIN1068E02。封面写 Si PIN photodiode，是单数，再写 S9195。副题是一行：Si PIN photodiode for violet-laser detection。正文两句和产品页相同。特性四条与产品页相同。应用写 Violet-laser detection and monitor。没有结构表。绝对最大额定值的标题没有写温度。反向电压 20 V，符号写成 VR max。工作温度 -40 to +100 °C，贮存温度 -55 to +125 °C，° 是 U+00B0。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。光谱范围典型 320 to 1000 nm，峰值 840 nm。光灵敏度条件 λ=405 nm，最小 0.25 A/W、典型 0.28 A/W。暗电流条件 VR=10 V，典型 0.5 nA、最大 5 nA。终端电容条件 VR=10 V, f=1 MHz，典型 60 pF、最大 80 pF。截止频率最小 30 MHz、典型 50 MHz，条件 VR=10 V, RL=50 Ω，Ω 是 U+03A9，λ=405 nm, -3 dB。噪声等效功率条件 VR=10 V, λ=λp，典型值写成 2.5 × 10-14，× 两边有空格，指数没有写成上标。单位写成 W/Hz1/2，1/2 没有写成上标。光谱图号 KPINB0289EB。光灵敏度温度特性图号 KPINB0290EB。暗电流图号 KPINB0291EB。终端电容图号 KPINB0292EB。外形图题写 Dimensional outline (unit: mm)。横排文字写 13.9 ± 0.2、12.35 ± 0.1、10.5 ± 0.1、Photosensitive surface、0.45 lead、7.5 ± 0.2、Anode terminal mark、1.4 和 Common to case。lead 的 l 是小写。图注写 The borosilicate glass window may extend a maximum of 0.1 mm beyond the upper surface of the cap.，borosilicate 的 b 是小写。手册图号是 KPINA0094EB。产品页资源名也是 KPINA0094EB.svg。注意事项的项目符号是 ∙，∙ 是 U+2219。末页写 Information described in this material is current as of September 2017.，句号后面有一个空格。最后一行写 Cat. No. KPIN1068E02  Sep. 2017 DN，E02 和 Sep 之间有两个空格。地址写 Higashi-ku。记为约 2017 年 9 月。`;

const s9219Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s9219_series_kspd1063e.pdf";

const s9219Measure =
  "规格表没有类型，没有截止频率，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，顺序是先 Typ. 再温度，Photosensitivity: λ=λp，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=10 mV，Rise time: V<sub>R</sub>=0 V，Terminal capacitance: V<sub>R</sub>=0 V, f=1 kHz，unless otherwise noted。1 和 k 之间有空格。两只产品页这一行相同。";

const placeS9219 =
  "手册应用写 Photometry、Luxmeter。这两句对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，注写 Conforms to specified range for V(λ)，不是按波段成像，所以不放在技术下面。";

const s9219SheetLead =
  `手册 ${s9219Sheet}。文件名是 s9219_series_kspd1063e.pdf。目录号 KSPD1063E07。后页页眉写成两行：Si photodiodes，是复数，再写 S9219 series。副题是 Spectral response like human eye。文本层没有单独的正文段。特性第一条写成 Accurate visible-compensated filter is used.，句末有句号。下一行是 High reliable metal package。再写 S9219: Metal package with BNC connector，下一行才是 (photosensitive area: ϕ11.3 mm)，ϕ 是 U+03D5。S9219-01 写成 S9219-01: TO-5 (photosensitive area: 3.6 × 3.6 mm)。应用写 Photometry、Luxmeter。绝对最大额定值的标题没有写温度。反向电压两只都是 5 V，符号写成 VR max。工作温度 S9219 是 -20 to +50 °C，S9219-01 是 -40 to +50 °C。贮存温度两只都是 -55 to +50 °C，° 是 U+00B0。注写成 *1:  No dew condensation，冒号后面是两个空格。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。光谱范围两只典型都是 380 to 780 nm，条件 *2 写 Conforms to specified range for V(λ)。峰值两只都是 550 nm。光灵敏度条件 λ=λp，S9219 典型 0.24 A/W，S9219-01 典型 0.22 A/W。短路电流条件 100 lx, 2856 K，S9219 典型 4.5 µA，S9219-01 典型 0.6 µA，µ 是 U+00B5。暗电流条件 VR=10 mV，S9219 典型 50 pA、最大 500 pA，S9219-01 典型 10 pA、最大 50 pA。上升时间条件 VR=0 V, RL=1 kΩ，Ω 是 U+2126，S9219 典型 2.5 µs，S9219-01 典型 0.5 µs。终端电容条件 VR=0 V, f=10 kHz，10 和 k 之间有空格，S9219 典型 1100 pF，S9219-01 典型 150 pF。光谱图号 KSPDB0227EE。产品页资源名是 kspdb0227ee.svg，字母是小写。暗电流图号 KSPDB0162EB，图题写 Dark current vs. reverse voltage (S7160/S9219 series)。终端电容图号 KSPDB0163EC，图题写 Terminal capacitance vs. reverse voltage (S7160/S9219 series)。外形图题写 Dimensional outlines (unit: mm)。S9219 这一侧写 25.0 ± 0.1、17.5 ± 0.1、11.3、Photosensitive area (100 mm2)、Photosensitive surface、BNC: UG-625B/U、Core: Cathode、Case: Anode、16.0、+0 和 -0.1。mm2 的 2 没有写成上标。图号 KSPDA0077EB。S9219-01 这一侧写 9.1 ± 0.2、8.3 ± 0.1、Window、6.1 ± 0.1、Photosensitive surface、0.45 lead、5.08 ± 0.2、1.5 max. 和 Common to case。lead 的 l 是小写。图号 KSPDA0078EB。图题还写 Dimensional outline (S7160, S9219, unit: mm) 和 Dimensional outline (S7160-01, S9219-01, unit: mm)。S7160 和 S7160-01 不在这 183 行索引里，前缀不同，不放进这一页。注意事项的项目符号是 ∙，∙ 是 U+2219。末页写 Information described in this material is current as of November 2020.，句号后面有一个空格。最后一行写 Cat. No. KSPD1063E07  Nov. 2020 DN，E07 和 Nov 之间有两个空格。地址写 Higashi-ku。记为约 2020 年 11 月。`;

const s9295Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s9295_series_kspd1064e.pdf";

const s9295Measure =
  "规格表没有类型，没有光灵敏度，没有暗电流，没有上升时间，没有截止频率，也没有终端电容。封装类别这一格写成 --。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，顺序是先 Typ. 再温度，Noise equivalent power: λ=λp, f=10 Hz，λ 是 U+03BB，冒号后面有一个空格，10 和 Hz 之间有空格，unless otherwise noted。两只产品页这一行相同。";

const placeS9295 =
  "手册应用写 NOx detection、Low-light-level measurement, etc.。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s9295SheetLead =
  `手册 ${s9295Sheet}。文件名是 s9295_series_kspd1064e.pdf。目录号 KSPD1064E04。后页页眉写成两行：Si photodiodes with preamp，photodiodes 是复数，再写 S9295 series。副题是 Large area photodiode integrated with op amp and TE-cooler。正文写 The S9295 series is。反馈电阻写成 10 GΩ，Ω 是 U+03A9。应用写 NOx detection、Low-light-level measurement, etc.。特性里制冷写成两行：S9295      : ΔT=50 °C，S9295 和冒号之间有六个空格，下一行 S9295-01: ΔT=30 °C，冒号前面没有空格。Δ 是 U+0394，° 是 U+00B0。封面另写 The S9295 series may be damaged by Electro Static Discharge, etc. Please see Precautions in P.6.。绝对最大额定值反向没有单独的光电二极管反向电压。前置放大器电源 Vcc 是 ±20 V。工作温度 -30 to +60 °C，贮存温度 -40 to +80 °C。注写成 *1: No dew condensation，冒号后面是一个空格。制冷器允许电压写成 5 V*3，注 *3 写 S9295-01: 3.7 V。制冷器允许电流 1 A。热敏电阻功耗 0.2 mW。注 *2 写 Ripple max.: 10%。推荐工作条件电源是 ±5 to ±15 V，制冷器电流 0.8 A max.，热敏电阻功耗 0.03 mW max.，负载电阻 100 kΩ min.，Ω 是 U+2126。Note 写成 Note:  Exceeding，冒号后面是两个空格。电特性表头写 Electrical and optical characteristics (Typ. Vcc=±15 V, RL=1 MΩ)，Ω 是 U+03A9。S9295 这一列条件是 Td=-25 °C，S9295-01 是 Td=-5 °C。光谱范围 190 to 1100 nm，峰值 960 nm，反馈电阻 10 GΩ，印在两只中间。GΩ 的 Ω 是 U+2126。光灵敏度条件 λ=200 nm 是 0.9 V/nW，λ=λp 是 5.1 V/nW，也印在中间。输出噪声条件 Dark state, f=10 Hz，S9295 是 20 µV rms/Hz1/2，S9295-01 是 25 µV rms/Hz1/2，µ 是 U+00B5，1/2 没有写成上标。噪声等效功率条件 λ=λp, f=10 Hz，S9295 是 4，S9295-01 是 5，单位写成 fW/Hz1/2。输出失调电压 ±2 mV，输出幅度 13 V，供电电流 0.3 mA，印在中间。截止频率条件 -3 dB，S9295 是 190 Hz，S9295-01 是 180 Hz。热敏电阻 S9295 是 86 kΩ，S9295-01 是 30 kΩ。光谱图号 KSPDB0228EA。频率响应图号 KSPDB0229EA。噪声等效功率图号 KSPDB0230EB。输出噪声图号 KSPDB0231EA。元件温度图号 S9295 是 KSPDB0151EB，图题还写 S6204/-03、S7875/-02、S8785/-02。S9295-01 是 KSPDB0172EB，图题还写 S6204-01、S8785-01。接线图号 KSPDC0047EA，写 Rf=10 GΩ，并写 S9295: Two-stage、S9295-01: One-stage。热敏电阻图号 KSPDB0152EA，图题还写 S6204 series、S8785 series。这些别的前缀不在这 183 行索引里，不放进这一页。外形图两侧都写 42.0 ± 0.4、34.0 ± 0.2、ϕ24.3 ± 0.2、Photosensitive area、Window、ϕ16.0 ± 0.2、(2 ×)ϕ4、Sapphire window (t=0.5)、Photosensitive surface、ϕ1.0 Lead 和 Index mark，ϕ 是 U+03D5。S9295 图号 KSPDA0071EC。S9295-01 图号 KSPDA0079EB。图注写 A tantalum or ceramic capacitor of 0.1 to 10 µF，µ 是 U+00B5。引脚符号是 U+F0C3 和 U+F0C9。末页写 Information described in this material is current as of February, 2021.，February 后面有一个逗号。最后一行写 Cat. No. KSPD1064E04  Feb. 2021 DN，E04 和 Feb 之间有两个空格。地址写 Higashi-ku。记为约 2021 年 2 月。`;

const s9674Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s9674_kspd1070e.pdf";

const s9674Measure =
  "规格表没有类型，没有截止频率，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，顺序是先温度再 Typ.，Photosensitivity: λ=λp，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>==5 V，等号写成两个，Terminal capacitance: V<sub>R</sub>=0 V, f=1 MHz，unless otherwise noted。1 和 M 之间有空格。测量条件没有写上升时间。";

const placeS9674 =
  "手册应用写 Rain sensor、Sun sensor, etc.。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s9674Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，表面贴装产品注意事项 Precautions / Surface mount type products 标 407 KB/PDF，文件名是 kxx-a12029-eng.pdf。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，技术笔记 Technical note / Si photodiodes 标 2.8 MB/PDF。";

const s9674SheetLead =
  `手册 ${s9674Sheet}。文件名是 s9674_kspd1070e.pdf。目录号 KSPD1070E05。封面写 Si photodiode，再写 S9674。副题分成两行：Applicable to lead-free solder reflow and wide，下一行 temperature range。正文把 reflow 的 fl 写成 ﬂ，ﬂ 是 U+FB02。特性第一条也写成 reﬂow。电特性表头写成 Electrical and optical characterisitcs，characterisitcs 少了一个 c。光灵敏度写成 Photo sensitivity，中间有空格。温度系数写成 coefﬁcient，ﬁ 是 U+FB01。绝对最大反向电压 10 V，符号写成 VR max.，后面有句号。工作温度和贮存温度都是 -40 to +125 °C，° 是 U+00B0。回流焊写成 Reﬂow soldering condition*1，Peak temperature 260 °C, two times (see page 5)。注 *1 写 JEDEC level 4。光谱范围典型 320 to 1100 nm，峰值 960 nm。光灵敏度条件 λ=λp，最小 0.6 A/W、典型 0.7 A/W。短路电流条件 100 lx, 2856 K，典型 4.8 μA，μ 是 U+03BC。短路电流温度系数典型 +0.1 %/°C。半值角典型 ±60 degree。暗电流条件 VR=5 V，典型 0.01 nA、最大 1 nA。暗电流温度系数典型 1.12 times/°C。上升时间条件 VR=0 V, RL=1 kΩ，Ω 是 U+03A9，10 to 90%，典型 2 μs。终端电容条件 VR=0 V, f=10 kHz，10 和 k 之间有空格，典型 500 pF。光谱图号 KSPDB0248EA。产品页资源名也是 KSPDB0248EA.svg。光灵敏度温度特性图号 KSPDB0322EB。线性图号 KSPDB0323EA。暗电流图号 KSPDB0250EB。指向性图号 KSPDB0249EA。终端电容图号 KSPDB0251EA。外形图题写 Dimensional outline (unit: mm)。图上写 Photosensitive area (2 × 2)、5.7、4.6、(4.1)、Cathode index、Photosensitive surface、1.4 ± 0.2、0.85、(0.55)、1.05、3.3、(2 ×) R0.3、(6.5)、(3.2) 和 Recommended land pattern。公差写 Tolerance unless otherwise noted: ±0.15, ±2°。手册图号是 KSPDA0179EC。产品页资源名也是 KSPDA0179EC.svg。包装写 Reel (conforms to JEITA ET-7200)，数量 2000 pcs/reel。载带图号 KSPDC0088EA。回流温度曲线图号 KPINB0385EB。第 5 页写 tesitng，testing 少了一个 i。末页写 Information described in this material is current as of July, 2015.，July 后面有一个逗号。最后一行写 Cat. No. KSPD1070E05  Jul. 2015 DN，E05 和 Jul 之间有两个空格。地址写 Higashi-ku。记为约 2015 年 7 月。`;

const s9981Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s9981-01ct_kspd1089e.pdf";

const s9981Measure =
  "规格表没有类型，没有截止频率，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，顺序是先温度再 Typ.，Photosensitivity: λ=λp，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>==5 V，等号写成两个，Terminal capacitance: V<sub>R</sub>=0 V, f=1 MHz，unless otherwise noted。1 和 M 之间有空格。测量条件没有写上升时间。";

const placeS9981 =
  "手册应用写 Raindrop detection、Sunlight detection and the like。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s9981SheetLead =
  `手册 ${s9981Sheet}。文件名是 s9981-01ct_kspd1089e.pdf。目录号 KSPD1089E02。文本层从正文起句。后页页眉写 Si photodiode，再写 S9981-01CT。正文写 The S9981-01CT is，reflow 是普通字母，没有写成 ﬂ。特性写 Compatible with lead-free reflow soldering、Surface mount type, compact, thin leadless package、Operating/storage temperature: -40 to +125 °C、Photosensitive area: 1.3 × 1.3 mm、High sensitivity: 0.65 A/W (λ=960 nm)。应用写 Raindrop detection、Sunlight detection and the like。结构表感光面积 1.3 × 1.3 mm，封装 Glass epoxy，密封材料 Silicone resin。反向电压 10 V，符号写成 VR max.，条件 Ta=25 °C。工作温度和贮存温度都是 -40 to +125 °C，条件写 No dew condensation*1，° 是 U+00B0。回流焊条件写 JEDEC MSL 4，Peak temperature: 250 °C, twice (see P.5)。注写成 *1:  When，冒号后面是两个空格，并写 high temperature environment。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。光谱范围典型 320 to 1100 nm，峰值 960 nm。光灵敏度条件 λ=λp，最小 0.55 A/W、典型 0.65 A/W。短路电流条件 100 lx, 2856 K，典型 1.65 µA，µ 是 U+00B5。短路电流温度系数典型 +0.1 %/°C。半功率角写成 Half-power angle，典型 ±60 degrees。暗电流条件 VR=5 V，典型 0.01 nA、最大 1 nA。暗电流温度系数典型 1.12 times/°C。上升时间条件 VR=0 V, RL=1 kΩ，Ω 是 U+2126，10 to 90%，典型 0.5 µs。终端电容条件 VR=0 V, f=10 kHz，10 和 k 之间有空格，典型 200 pF、最大 400 pF。光谱图号 KSPDB0385EA。产品页资源名也是 KSPDB0385EA.svg。光灵敏度温度特性图号 KSPDB0322EB。线性图号 KSPDB0386EA。暗电流图号 KSPDB0387EA。终端电容图号 KSPDB0388EA。指向性图号 KSPDB0389EC。第 2 页还有一行写 Short circuit current vs. illuminance (S9674)。S9674 是别的前缀，已经单独成页。外形图题写 Dimensional outline (unit: mm)。图上写 Photosensitive area (1.3 × 1.3)、4.2、(3.5)、Photosensitive surface、1.4 ± 0.2、0.85、(0.55)、(2×) R0.3、0.85、2.2 和 Recommended land pattern。(2×) 的 × 两边没有空格。公差写 Tolerance unless otherwise noted: ±0.15, ±2°。芯片位置写 Chip position accuracy: with respect to package center，并写 X≤±0.2, Y≤±0.2, θ≤±2°，≤ 是 U+2264，θ 是 U+03B8。手册图号是 KSPDA0218EA。产品页资源名是 KSPDA0218EA,0.svg，多了逗号和 0。焊盘图号 KPINC0040EA。包装写 Reel (conforms to JEITA ET-7200)，外径写成 Reel outer diameter 254 mm，数量 2000 pcs/reel。载带图上的直径写成 ɸ1.5，ɸ 是 U+0278。载带图号 KSPDC0096EA。回流曲线图号 KPINB0440EA，峰值写成 250 °C max.。末页写 Information described in this material is current as of March 2023.。最后一行写 Cat. No. KSPD1089E02  Mar. 2023 DN，E02 和 Mar 之间有两个空格。地址写 Higashi-ku。记为约 2023 年 3 月。`;

const s10043Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s10043_kspd1072e.pdf";

const s10043Measure =
  "规格表没有类型，没有截止频率，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Photosensitivity: λ=193 nm，λ 是 U+03BB，冒号后面有一个空格。这一行没有写 Typ.，也没有写暗电流、上升时间和终端电容的条件。";

const placeS10043 =
  "手册应用写 ArF excimer laser detection、Various UV detection。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s10043Docs =
  "相关文档里未密封产品注意事项 Precautions / Unsealed products 标 373 KB/PDF，文件名是 kxx-a12014-eng.pdf，这一条出现两次。免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF。金属、陶瓷和塑料产品注意事项 Precautions / Metal, Ceramic, Plastic products 标 290 KB/PDF。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，技术笔记 Technical note / Si photodiodes 标 2.8 MB/PDF。";

const s10043SheetLead =
  `手册 ${s10043Sheet}。文件名是 s10043_kspd1072e.pdf。目录号 KSPD1072E03。封面写 Si photodiode，再写 S10043。副题是一行：Highly reliable photodiode for VUV detection。正文和产品页第一句相同。第二句把 films 的 fi 写成 ﬁ，ﬁ 是 U+FB01。曝光量写成 1 kJ/cm2，2 没有写成上标。特性第一条在 expo- 处拆开，下一行写 sure to ArF (λ=193 nm) excimer laser，句末没有句号。第二条写成 Windowless package*1。应用写 ArF excimer laser detection、Various UV detection。绝对最大额定值标题写 Ta=25 °C。反向电压 5 V，符号写成 VR max。工作温度 -20 to +60 °C，贮存温度 -55 to +80 °C，° 是 U+00B0。注写成 *1:  The S10043 uses a windowless package，冒号后面是两个空格，并写 shipped with the package held with glass tape. Remove the glass tape when using.。注写成 *2:  No dew condensation，冒号后面也是两个空格。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。光谱范围典型 190 to 1000 nm，峰值 720 nm。光灵敏度条件 λ=193 nm，最小 10 mA/W、典型 15 mA/W。暗电流条件 VR=10 mV，典型 0.1 nA、最大 1 nA。终端电容条件 VR=0 V, f=10 kHz，10 和 k 之间有空格，典型 4 nF。上升时间条件 VR=0 V, RL=1 kΩ，Ω 是 U+03A9，10 to 90%，典型 9 μs，μ 是 U+03BC。光谱图号 KSPDB0257EA。灵敏度变化图号 KSPDB0264EE，条件写成 Ta=25 ˚C，˚ 是 U+02DA，图上还标了 S8552, S8553 和 S1227/S1337 series (unsealed product)。这些是别的前缀。外形图题写 Dimensional outline (unit: mm)。图上写 16.5 ± 0.2、Photosensitive area 10 × 10、Photosensitive surface、Glass、Black ceramic、(2 ×) ϕ0.5、Fe·Ni·Co alloy、15.1 ± 0.3、12.5 ± 0.2、Anode terminal mark 和 Tape。ϕ 是 U+03D5，· 是 U+00B7。芯片位置写 Chip position accuracy with respect to the package center，并写 -0.3≤X, Y≤+0.3，≤ 是 U+2264。手册图号是 KSPDA0171EB。产品页资源名也是 KSPDA0171EB.svg。操作注意的项目符号是 ·，· 是 U+00B7。紫外注意事项的项目符号是 ∙，∙ 是 U+2219。末页写 Information described in this material is current as of December 2016.，句号后面有一个空格。最后一行写 Cat. No. KSPD1072E03  Dec. 2016 DN，E03 和 Dec 之间有两个空格。地址写 Higashi-ku。记为约 2016 年 12 月。`;

const s10625Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s10625-01ct_kspd1081e.pdf";

const s10625Measure =
  "规格表没有类型，没有截止频率，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Photosensitivity: λ=λp，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=1 V，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，Typ.，unless otherwise noted。10 和 k 之间有空格。Typ. 写在电容条件后面。测量条件没有写上升时间。";

const placeS10625 =
  "手册应用写 Optical switches。这句话对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s10625SheetLead =
  `手册 ${s10625Sheet}。文件名是 s10625-01ct_kspd1081e.pdf。目录号 KSPD1081E03。封面写 Si photodiode，再写 S10625-01CT。副题是一行：COB type, applicable to lead-free solder reﬂow，ﬂ 是 U+FB02。正文两句和产品页相同，但 reflow 的 fl 写成 ﬂ。特性写 COB type、Small package: 3.2 × 2.7 × 1.1t mm、Applicable to lead-free solder reﬂow、Photosensitive area: 1.3 × 1.3 mm。封装尺寸的 × 是 U+00D7，1.1 后面的 t 没有写成上标，t 和 mm 之间有一个空格。应用写 Optical switches。结构表头写成 Speciﬁcation，ﬁ 是 U+FB01。感光面积 1.3 × 1.3 mm，封装 Glass epoxy，密封材料 Epoxy resin。反向电压 10 V，符号写成 VR max，条件 Ta=25 °C。工作温度 -25 to +85 °C，贮存温度 -40 to +100 °C，° 是 U+00B0。回流焊写成 Reﬂow soldering conditions*1，Peak temperature 240 °C max., 1 time (see page 5)。注 *1 写 JEDEC level 4。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。光谱范围典型 320 to 1100 nm，峰值 940 nm。光灵敏度条件 λ=λp，典型 0.54 A/W。短路电流条件写成 100 lx, 2856K，2856 和 K 之间没有空格，最小 1.4 μA、典型 1.9 μA、最大 2.4 μA，μ 是 U+03BC。暗电流条件 VR=1 V，典型 0.01 nA、最大 10 nA。温度系数写成 Temperature cofﬁcient of ID，cofﬁcient 少了一个 e，ﬁ 是 U+FB01，典型 1.12 times/°C。上升时间条件 VR=0 V, RL=1 KΩ，K 是大写，Ω 是 U+03A9，10 to 90%，典型 0.5 μs。终端电容条件 VR=0 V, f=10 kHz，典型 200 pF、最大 400 pF。光谱图号 KSPDB0310EA。产品页资源名也是 KSPDB0310EA.svg。短路电流图号 KSPDB0311EA。指向性图号 KSPDB0312EA。暗电流图号 KSPDB0337EA。终端电容图号 KSPDB0338EA。外形图题写 Dimensional outlines (unit: mm)。图上写 Photosensitive area 1.3 × 1.3、3.2*、(2.3)、Photosensitive surface、(4 ×) (R0.25)、2.0、1.1、Anode (common)、Cathode (common)、Electrode 和 Index mark。公差写 Tolerance unless otherwise noted: ±0.2。芯片位置写 Chip position accuracy with respect to package dimensions marked *，并写 X, Y≤±0.3，≤ 是 U+2264。手册图号是 KSPDA0207EA。产品页资源名也是 KSPDA0207EA.svg。焊盘图号 KSPDC0084EA。包装写 Reel (conforms to JEITA ET-7200)，外径 178 mm，数量 2000 pcs/reel。载带图号 KPINC0024EA。回流曲线图号 KSPDB0313EC，峰值写成 240 °C max.。第 5 页写 tesitng，testing 少了一个 i。末页写 Information described in this material is current as of July 2017.，句号后面有一个空格。最后一行写 Cat. No. KSPD1081E03  Jul. 2017 DN，E03 和 Jul 之间有两个空格。地址写 Higashi-ku。记为约 2017 年 7 月。`;

const s10783Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s10783_etc_kpin1079e.pdf";

const s10783Measure =
  "规格表没有类型，也没有上升时间。封装类别这一格写成 --。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，顺序是先温度再 Typ.，Photosensitivity: λ=780 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=2.5 V，Cutoff frequency: V<sub>R</sub>=2.5 V, λ=780 nm，Terminal capacitance: V<sub>R</sub>=2.5 V, f=1 MHz，Noise equivalent power: V<sub>R</sub>=2.5 V，unless otherwise noted。1 和 M 之间有空格。噪声等效功率的条件没有写波长。";

const placeS10783 =
  "手册应用写 Laser diode monitors of optical disk unit (high-speed APC)、Sensors for red laser diode。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s10783SheetLead =
  `手册 ${s10783Sheet}。文件名是 s10783_etc_kpin1079e.pdf。目录号 KPIN1079E04。文本层从正文起句。后页页眉写 Si PIN photodiodes，是复数，再写 S10783, S10784, S11062-35GT。正文写 These are photosensors for high-speed APC (automatic power control)，并写 S10783 is a surface-mount type。特性写 High-speed response，下面写 300 MHz typ. (λ=650 nm, VR=2.5 V) 和 250 MHz typ. (λ=780 nm, VR=2.5 V)。灵敏度写成 S10783, S11062-35GT: 0.46 A/W typ. (λ=660 nm)。应用写 Laser diode monitors of optical disk unit (high-speed APC)、Sensors for red laser diode。结构表 S10783 感光面积 ϕ0.8 mm，ϕ 是 U+03D5，有效感光面积 0.5 mm2，2 没有写成上标，封装 Plastic，密封材料是横线。反向电压 20 V，功耗 50 mW，印在三只中间。工作温度 -25 to +85 °C，贮存温度 -40 to +100 °C，° 是 U+00B0。注写成 *1:  No dew condensation，冒号后面是两个空格。焊接温度 S10783 是横线。封面另写 S10783 and S10784 do not support lead-free soldering.。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。S10783 光谱范围 330 to 1040 nm，峰值 760 nm。光灵敏度条件 λ=660 nm，最小 0.41 A/W、典型 0.46 A/W。λ=780 nm，最小 0.47 A/W、典型 0.52 A/W。暗电流条件 VR=2.5 V，典型 0.01 nA、最大 1.0 nA。温度系数典型 1.15 times/°C。截止频率条件 VR=2.5 V, RL=50 Ω，Ω 是 U+2126。λ=660 nm，最小 150 MHz、典型 300 MHz。λ=780 nm，最小 125 MHz、典型 250 MHz。终端电容条件 VR=2.5 V, f=1 MHz，典型 4.5 pF、最大 9 pF。噪声等效功率条件 VR=2.5 V，典型写成 3.5 × 10-15，× 两边有空格，指数没有写成上标。单位写成 W/Hz1/2，1/2 没有写成上标。光谱图号 KPINB0355EB。产品页资源名是 KPINB0355.svg，没有 EB。线性图号 KPINB0396EB。频率图号 KPINB0360EA 和 KPINB0361EA。外形图题写 Dimensional outline (unit: mm)，并写 S10783。图上写 Photosensitive area (ɸ0.8)、4.1 ± 0.2、(Including burr)、1.5 ± 0.4、4.0*、7.0 ± 0.3、0.7 ± 0.3、Photosensitive surface、NC、Cathode、Anode。ɸ 是 U+0278。公差写 Tolerance unless otherwise noted: ±0.1。位置写 X, Y≤±0.2 和 θ≤±2°，≤ 是 U+2264，θ 是 U+03B8。并写 Lead surface finish: silver plating、Standard packing: stick (50 pcs/stick)。手册图号是 KPINA0105EC。产品页资源名是 KPINA0105.svg，没有 EC。S10784 和 S11062-35GT 是别的前缀，不放进这一页。S10784 是第 133 行，S11062-35GT 是第 135 行。末页写 Information described in this material is current as of July 2025.。最后一行写 Cat. No. KPIN1079E04  Jul. 2025 DN，E04 和 Jul 之间有两个空格。地址写 Chuo-ku。记为约 2025 年 7 月。`;

const s10784Measure =
  "规格表没有类型，也没有上升时间。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，顺序是先温度再 Typ.，Photosensitivity: λ=780 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=2.5 V，Cutoff frequency: V<sub>R</sub>=2.5 V, λ=780 nm，Terminal capacitance: V<sub>R</sub>=2.5 V, f=1 MHz，Noise equivalent power: V<sub>R</sub>=2.5 V，unless otherwise noted。1 和 M 之间有空格。噪声等效功率的条件没有写波长。";

const s10784SheetLead =
  `手册仍是 ${s10783Sheet}。文件名是 s10783_etc_kpin1079e.pdf。目录号 KPIN1079E04。正文写 S10784 is a plastic package with lens。特性灵敏度写成 S10784: 0.45 A/W typ. (λ=660 nm)。高速响应两行和 S10783 相同：300 MHz typ. (λ=650 nm, VR=2.5 V)，250 MHz typ. (λ=780 nm, VR=2.5 V)。结构表 S10784 感光面积 ϕ3.0 mm，ϕ 是 U+03D5，有效感光面积 7.0 mm2，2 没有写成上标，封装写成 Plastic with lens，密封材料是横线。反向电压 20 V，功耗 50 mW，工作温度 -25 to +85 °C，贮存温度 -40 to +100 °C，三只共用。焊接温度 S10784 是横线。封面写 S10783 and S10784 do not support lead-free soldering.。电特性表 S10784 光谱范围 340 to 1040 nm，峰值 760 nm。光灵敏度条件 λ=660 nm，最小 0.40 A/W、典型 0.45 A/W。λ=780 nm，最小 0.46 A/W、典型 0.51 A/W。暗电流条件 VR=2.5 V，典型 0.01 nA、最大 1.0 nA。温度系数典型 1.15 times/°C。截止频率条件 VR=2.5 V, RL=50 Ω，Ω 是 U+2126。λ=660 nm，最小 150 MHz、典型 300 MHz。λ=780 nm，最小 125 MHz、典型 250 MHz。终端电容条件 VR=2.5 V, f=1 MHz，典型 4.5 pF、最大 9 pF。噪声等效功率条件 VR=2.5 V，典型写成 3.5 × 10-15，× 两边有空格，指数没有写成上标。单位写成 W/Hz1/2。光谱图号 KPINB0355EB。产品页资源名是 KPINB0355.svg，没有 EB。外形图题写 Dimensional outline (unit: mm)，并写 S10784。图上写 6°、8°、4.0 ± 0.2、4.2 max.、2.2 ± 0.15、(Including burr)、0.7、Center of lens、Lens ɸ3.0、3.8*、R1.5、1.2、2.54。ɸ 是 U+0278。公差写 Tolerance unless otherwise noted: ±0.1。位置写 X, Y≤±0.2 和 θ≤±2°，≤ 是 U+2264，θ 是 U+03B8。并写 Lead surface finish: silver plating、Standard packing: polyethylene pack [anti-static type]，下一行写 (500 pcs/pack)。手册图号是 KPINA0032EC。同一页还写了 KPINA0032EVC。产品页资源名是 KPINA0032EC.svg。S10783 已经单独成页。S11062-35GT 是第 135 行，前缀不同，不放进这一页。末页写 Information described in this material is current as of July 2025.。最后一行写 Cat. No. KPIN1079E04  Jul. 2025 DN，E04 和 Jul 之间有两个空格。地址写 Chuo-ku。记为约 2025 年 7 月。`;

const s10993Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s10993-02ct_kpic0087e.pdf";

const s10993Measure =
  "规格表没有类型，没有上升时间，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，顺序是先温度再 Typ.，Photosensitivity: λ=λp，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=2.5 V，Cutoff frequency: V<sub>R</sub>=2.5 V，Terminal capacitance: V<sub>R</sub>=2.5 V, f=1 MHz，unless otherwise noted。1 和 M 之间有空格。截止频率的条件没有写波长，也没有写 RL 和 -3 dB。";

const placeS10993 =
  "手册应用写 Optical switches。这句话对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s10993SheetLead =
  `手册 ${s10993Sheet}。文件名是 s10993-02ct_kpic0087e.pdf，文件名写 kpic。目录号写成 KPIN1087E03，目录号写 KPIN。封面写 Si PIN photodiode，再写 S10993-02CT。副题是一行：COB type, applicable to lead-free solder reﬂow，ﬂ 是 U+FB02。正文写 The S10993-02CT is a，有 is。processes 在 pro- 处拆开，下一行写 cesses。特性写 COB type、Small package: 3.1 × 1.8 × 0.8t mm、Applicable to lead-free solder reﬂow、Photosensitive area: 1.06 × 1.06 mm。封装尺寸的 × 是 U+00D7，0.8 后面的 t 没有写成上标，t 和 mm 之间有一个空格。应用写 Optical switches。结构表头写成 Speciﬁcation，ﬁ 是 U+FB01。感光面积 1.06 × 1.06 mm，封装 Glass epoxy，密封材料 Silicone resin。反向电压 10 V，符号写成 VR max，条件 Ta=25 °C。工作温度 -25 to +85 °C，贮存温度 -40 to +100 °C，条件写 No dew condensation*1，° 是 U+00B0。回流焊写成 Reﬂow soldering conditions*2，Peak temperature 260 °C max., 2 times (see P.6)。注 *2 写 JEDEC level 2a。注写成 *1:  When，冒号后面是两个空格。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。光谱范围典型 380 to 1100 nm，峰值 960 nm。光灵敏度条件 λ=650 nm，最小 0.41 A/W、典型 0.46 A/W。λ=λp，典型 0.6 A/W。短路电流条件 100 lx, 2856 K，典型 1.2 μA，μ 是 U+03BC。暗电流条件 VR=2.5 V，典型 0.02 nA、最大 1 nA。截止频率条件 VR=2.5 V, λ=650 nm，RL=50 Ω，Ω 是 U+03A9，-3 dB，最小 5 MHz、典型 10 MHz。终端电容条件 VR=2.5 V, f=1 MHz，典型 6 pF、最大 12 pF。光谱图号 KPINB0390EA。产品页资源名也是 KPINB0390EA.svg。光灵敏度温度特性图号 KPINB0398EB。线性图号 KPINB0397EA。暗电流图号 KPINB0391EA。终端电容图号 KPINB0392EA。指向性图号 KPINB0399EA。外形图题写 Dimensional outline (unit: mm)。图上写 3.1、Photosensitive surface、Photosensitive area 1.06 × 1.06、(0.25)、1.2、0.6、1.75、Cathode、Anode、Index mark 和 Electrode。公差写 Tolerance unless otherwise noted: ± 0.1，± 后面有一个空格。芯片位置写 X, Y≤±0.15，≤ 是 U+2264。手册图号是 KPINA0118EA。产品页资源名也是 KPINA0118EA.svg。焊盘图号 KPINC0022EA。包装写 Reel (conforms to JEITA ET-7200)，外径 180 mm，数量 3000 pcs/reel。载带图号 KPINC0023EA。回流曲线图号 KPINB0403EB，峰值写成 260 °C max.。末页写 Information described in this material is current as of February 2019.，句号后面有一个空格。最后一行写 Cat. No. KPIN1087E03  Feb. 2019 DN，E03 和 Feb 之间有两个空格。地址写 Higashi-ku。记为约 2019 年 2 月。`;

const s11062Measure =
  "规格表没有类型，也没有上升时间。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，顺序是先温度再 Typ.，Photosensitivity: λ=780 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=2.5 V，Cutoff frequency: V<sub>R</sub>=2.5 V, λ=780 nm，Terminal capacitance: V<sub>R</sub>=2.5 V, f=1 MHz，Noise equivalent power: V<sub>R</sub>=2.5 V，unless otherwise noted。1 和 M 之间有空格。噪声等效功率的条件没有写波长。";

const s11062SheetLead =
  `手册仍是 ${s10783Sheet}。文件名是 s10783_etc_kpin1079e.pdf。目录号 KPIN1079E04。文本层从正文起句。后页页眉写 Si PIN photodiodes，是复数，再写 S10783, S10784, S11062-35GT。正文写 These are photosensors for high-speed APC (automatic power control)，并写 S11062-35GT is a surface-mount type leadless package that supports lead-free reflow soldering。下一句写 The S11062-35GT can reduce stray light by shielding the outside of the photosensitive area.。特性写 High-speed response，下面写 300 MHz typ. (λ=650 nm, VR=2.5 V) 和 250 MHz typ. (λ=780 nm, VR=2.5 V)。灵敏度写成 S10783, S11062-35GT: 0.46 A/W typ. (λ=660 nm)。另有一条 Light-shielding outside of photosensitive area，下一行写 (S11062-35GT)。应用写 Laser diode monitors of optical disk unit (high-speed APC)、Sensors for red laser diode。结构表右列是 S11062-35GT，感光面积 ϕ0.79 mm，ϕ 是 U+03D5，有效感光面积 0.49 mm2，2 没有写成上标，封装 Glass epoxy，密封材料 Silicone resin。反向电压 20 V，功耗 50 mW，工作温度 -25 to +85 °C，贮存温度 -40 to +100 °C，三只共用，° 是 U+00B0。焊接温度 S11062-35GT 写成 245 (twice)*2。注写成 *1:  No dew condensation，冒号后面是两个空格。注 *2 写 Reflow soldering, JEDEC J-STD-020 MSL 5a, see P.8。封面另写 S10783 and S10784 do not support lead-free soldering.。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。S11062-35GT 光谱范围 330 to 1000 nm，峰值 760 nm。光灵敏度条件 λ=660 nm，最小 0.41 A/W、典型 0.46 A/W。λ=780 nm，最小 0.47 A/W、典型 0.52 A/W。暗电流条件 VR=2.5 V，典型 0.01 nA、最大 1.0 nA。温度系数典型 1.15 times/°C。截止频率条件 VR=2.5 V, RL=50 Ω，Ω 是 U+2126。λ=660 nm，最小 150 MHz、典型 300 MHz。λ=780 nm，最小 125 MHz、典型 250 MHz。终端电容条件 VR=2.5 V, f=1 MHz，典型 4.5 pF、最大 9 pF。噪声等效功率条件 VR=2.5 V，典型写成 3.5 × 10-15，× 两边有空格，指数没有写成上标。单位写成 W/Hz1/2，1/2 没有写成上标。光谱图号 KPINB0355EB。产品页资源名是 KPINB0355.svg，没有 EB。线性图号 KPINB0396EB。指向性图 S11062-35GT 的图号是 KPINB0469EA。频率图号 KPINB0360EA 和 KPINB0361EA。外形图题写 Dimensional outline (unit: mm)，并写 S11062-35GT。图上写 Photosensitive area、ɸ0.79、Cathode index、5.7*、(4.6)、(4.1)、Photosensitive surface、1.4 ± 0.2、0.95、(0.55)、(3.1)、4.0*、1.05、3.3、1.05、(2 ×) R0.3、(6.5)、(3.2)、0.8、2.5、(2.8) 和 Recommended land pattern。ɸ 是 U+0278，× 是 U+00D7。公差写 Tolerance unless otherwise noted:，下一行写 ±0.15, ±2°。芯片位置写 Chip position accuracy with respect to，下一行写 package dimensions marked*:，并写 X, Y ≤ ±0.2, θ ≤ ±2°，≤ 两边有空格，≤ 是 U+2264，θ 是 U+03B8。手册图号是 KPINA0130EA。产品页资源名是 KPINA0130.svg，没有 EA。包装写 Reel (conforms to JEITA ET-7200)，外径 254 mm，轴径 100 mm，带宽 12 mm，材料 PS，数量 2000 pcs/reel。载带图号 KPINC0045EA。回流曲线图号 KPINB0470EA，峰值写成 245 °C max.。注意的项目符号是 ∙，∙ 是 U+2219。S10783 和 S10784 已经单独成页。末页写 Information described in this material is current as of July 2025.。最后一行写 Cat. No. KPIN1079E04  Jul. 2025 DN，E04 和 Jul 之间有两个空格。地址写 Chuo-ku。记为约 2025 年 7 月。`;

const s11141Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s11141-10_s11142-10_kspd1083e.pdf";

const s11141Measure =
  "规格表没有类型，没有光谱范围，没有峰值，没有光灵敏度，没有上升时间，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，V<sub>R</sub>=5 V。没有写 Typ.，也没有写光灵敏度、暗电流、截止频率和终端电容各自的条件。";

const placeS11141 =
  "手册应用写 Backscattered electron detector for scanning electron microscope (SEM)。这句话对不上本站的应用标签，所以不放在应用下面。没有写 TOF。手册画的是增益和探测效率对电子能量的曲线，不是按波段成像，所以不放在技术下面。";

const s11141Docs =
  "相关文档里未密封产品注意事项 Precautions / Unsealed products 标 373 KB/PDF，文件名是 kxx-a12014-eng.pdf，这一条出现两次。免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，技术笔记 Technical note / Si photodiodes 标 2.8 MB/PDF。";

const s11141SheetLead =
  `手册 ${s11141Sheet}。文件名是 s11141-10_s11142-10_kspd1083e.pdf。目录号 KSPD1083E01。封面写 Electron beam detector，再写 Si photodiodes，再写 S11141-10 和 S11142-10。副题分成两行：High sensitivity, direct detection of low，下一行写 energy (1 keV or more) electron beams。封面没有正文段。特性写 Direct detection of low energy (1 keV or more) electron beams with high sensitivity。增益写成 High gain: 300 times,，下一行写 high detection efﬁ ciency: 72 % (incident electron en-，再下一行写 ergy: 1.5 keV)。ﬁ 是 U+FB01，ﬁ 和 ciency 之间有一个空格，百分号前面有一个空格，en- 在行末拆开。感光面积写成 Large active area size，下一行写 S11141-10: 10 × 10 mm，× 是 U+00D7。孔写成 ϕ2.0 mm hole in center of active area，ϕ 是 U+03D5。应用写 Backscattered electron detector for scanning electron microscope (SEM)。结构表左列是 S11141-10，感光面积 10 × 10 mm，元素数 1。封装 Ceramic 和窗材料 None 印在两只中间。反向电压 20 V，符号写成 VR max.，后面有句号，条件 Ta=25 °C。工作温度 -20 to +60 °C，贮存温度 -20 to +80 °C，° 是 U+00B0。焊接写成 260 °C or less, within 5 s。注写成 *1: No condensation，冒号后面是一个空格。Note 写成 Note:  Exceeding，冒号后面是两个空格。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。入射电子能量范围最小 1 keV、最大 30 keV，典型是横线。输出电流条件 Electron energy 1.5 keV，Ip=100 pA*3，典型 30 nA。暗电流条件 VR=10 mV，典型 0.5 nA、最大 3 nA。VR=5 V，典型 5 nA、最大 60 nA。终端电容条件 VR=0 V, f=10 kHz，10 和 k 之间有空格，典型 1700 pF、最大 2500 pF。VR=5 V, f=10 kHz，典型 450 pF、最大 680 pF。截止频率表头写成 Cut-off frequency，中间有连字符。条件 VR=0 V, RL=50 Ω，Ω 是 U+03A9，λ=400 nm, -3 dB，典型 0.4 MHz。VR=5 V, RL=50 Ω，λ=400 nm, -3 dB，典型 2.5 MHz。电子倍增增益条件 Electron energy 1.5 keV，Ip=100 pA*3，典型 300。注 *2 写 Per 1 element。注 *3 写 Injection current (probe current)。增益图号 KSPDB0344EA。探测效率图号 KSPDB0347EA。图下公式写成 GTH = Electorn energy/3.62，Electorn 少了一个 c。倍增原理图号 KSPDC0089EA。暗电流图号 KSPDB0345EA。终端电容图号 KSPDB0346EA。外形图题写 Dimensional outlines (unit: mm, tolerance unless otherwise noted: ±0.2)，outlines 是复数。图上写 S11141-10、25.0、(0.5)、10.0、ɸ2.3、(2 ×) 3.0、(2 ×) 0.2、Light shield Al、ɸ2.0、Chip hole、5.5 ± 0.2、Photosensitive area、Wire protection resin、ɸ7.0 和 Ceramic hole。ɸ 是 U+0278。手册图号是 KSPDA0187EA。产品页资源名也是 KSPDA0187EA.svg。焊接注意的项目符号是 ·，· 是 U+00B7。注意事项的项目符号是 ∙，∙ 是 U+2219。S11142-10 是第 137 行，前缀不同，不放进这一页。末页写 Information described in this material is current as of November, 2014.，November 后面有一个逗号，句号后面有一个空格。最后一行写 Cat. No. KSPD1083E01  Nov. 2014 DN，E01 和 Nov 之间有两个空格。地址写 Higashi-ku。记为约 2014 年 11 月。`;

const s11142SheetLead =
  `手册仍是 ${s11141Sheet}。文件名是 s11141-10_s11142-10_kspd1083e.pdf。目录号 KSPD1083E01。特性感光面积写成 S11142-10: 14 × 14 mm (6.925 × 6.925 mm/1 ch)，× 是 U+00D7。另有一条 S11142-10: 4-element photodiode，下一行写 Detects reﬂ ection electron beam position (angle)。ﬂ 是 U+FB02，ﬂ 和 ection 之间有一个空格。结构表右列是 S11142-10，感光面积 14 × 14 mm，元素数 4。封装 Ceramic 和窗材料 None 印在两只中间。反向电压 20 V，工作温度 -20 to +60 °C，贮存温度 -20 to +80 °C，焊接 260 °C or less, within 5 s，两只共用。电特性表头把这一列写成 S11142-10*2。入射电子能量范围最小 1 keV、最大 30 keV，典型是横线。输出电流条件 Electron energy 1.5 keV，Ip=100 pA*3，典型 30 nA。暗电流条件 VR=10 mV，典型 0.2 nA、最大 1.2 nA。VR=5 V，典型 3 nA、最大 60 nA。终端电容条件 VR=0 V, f=10 kHz，典型 800 pF、最大 1200 pF。VR=5 V, f=10 kHz，典型 200 pF、最大 300 pF。截止频率条件 VR=0 V, RL=50 Ω，Ω 是 U+03A9，λ=400 nm, -3 dB，典型 0.8 MHz。VR=5 V, RL=50 Ω，λ=400 nm, -3 dB，典型 5 MHz。电子倍增增益典型 300。注 *2 写 Per 1 element。外形图题仍写 Dimensional outlines (unit: mm, tolerance unless otherwise noted: ±0.2)。图上写 S11142-10、35.0、7.5 ± 0.2、ɸ2.3、Light shield Al、1.8 0.3、Anode common、0.15、ɸ2.0、Chip hole、Photosensitive area、14.0、Wire protection resin、ɸ7.0 和 Ceramic hole。ɸ 是 U+0278。文本层有一处写成 (cid:2)。手册图号是 KSPDA0188EA。产品页资源名也是 KSPDA0188EA.svg。S11141-10 已经单独成页。末页仍是 November, 2014，Cat. No. KSPD1083E01 Nov. 2014 DN。记为约 2014 年 11 月。`;

const s12109Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s12109-32_kpin1097e.pdf";

const s12109Measure =
  "规格表没有类型，感光面积写成 -，噪声等效功率写成 --。表头 Package category 的 c 是小写。封装类别原文写成 Receptacle<br />with FC panel。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Typ. 写在温度前面，Photosensitivity: λ=850 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=3.3 V，Cutoff frequency: V<sub>R</sub>=3.3 V，Terminal capacitance: V<sub>R</sub>=3.3 V, f=1 MHz,  unless otherwise noted。1 和 M 之间有空格。MHz 后面的逗号和 unless 之间有两个空格。截止频率的条件没有写波长，也没有写 RL 和 -3 dB。测量条件没有写上升时间，也没有写噪声等效功率。";

const placeS12109 =
  "手册应用写 Optical fiber communications、Optical measurement。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。手册和产品页都没有光谱响应图，也不是按波段成像，所以不放在技术下面。";

const s12109SheetLead =
  `手册 ${s12109Sheet}。文件名是 s12109-32_kpin1097e.pdf。目录号 KPIN1097E01。文本层从正文起句。正文和产品页相同：This high-speed photosensor was developed for optical fiber communication in the 0.85 µm band. This receptacle type Si PIN photodiode is compatible with GI-50 multimode optical fiber.。µm 的 µ 是 U+00B5。特性没有连字符：High-speed response: 1 GHz typ.、GI-50 multimode optical fiber compatible。应用写 Optical fiber communications、Optical measurement。绝对最大额定值反向电压 20 V，符号写成 VR max，没有句号，条件 Ta=25 °C。工作温度 -20 to +70 °C，贮存温度 -40 to +85 °C，条件写 No dew condensation*1，° 是 U+00B0。注写成 *1:  When，冒号后面是两个空格。Note 写成 Note:  Exceeding，冒号后面也是两个空格。电特性表头写 Electrical and optical characteristics (Ta=25 °C, unless otherwise noted)。光谱范围典型 320 to 1000 nm，峰值 760 nm。光灵敏度写成 Photosensitivity*2，条件 λ=850 nm, VR=3.3 V，最小 0.25 A/W、典型 0.42 A/W。注 *2 写 Using a GI-50 multimode optical fiber。暗电流条件 Dark state, VR=3.3 V，典型 1 pA、最大 100 pA。截止频率条件 VR=3.3 V, RL=50 Ω，Ω 是 U+2126，λ=850 nm, -3 dB，典型 1 GHz。终端电容条件 VR=3.3 V, f=1 MHz，下一行写 Case: GND，典型 1.6 pF。外形图题写 Dimensional outline (unit: mm)。图上写 9.25 ± 0.1、(2 ×) ɸ2.2 ± 0.1、11*、Housing、JIS C5970、FC receptacle、ɸ2.54*。ɸ 是 U+0278，× 是 U+00D7。公差写 Tolerance unless otherwise noted: ±0.2。并写 * Reference values。手册图号是 KPINA0129EA。产品页资源名也是 KPINA0129EA.svg。引脚写 Cathode、Case*3、Anode。注 *3 写 It is not connected to the housing.。焊接写 Soldering temperature: 260 °C (within 10 seconds)。注意事项的项目符号是 ∙，∙ 是 U+2219。末页写 The content of this document is current as of June 2023.。最后一行写 Cat. No. KPIN1097E01  Jun. 2023 DN，E01 和 Jun 之间有两个空格。地址写 Higashi-ku。记为约 2023 年 6 月。`;

const s12271Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s12271_kpin1085e.pdf";

const s12271Measure =
  "规格表没有类型，没有上升时间，也没有窗材料。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，顺序是先温度再 Typ.，Photosensitivity: λ=960 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=100 V，Cutoff frequency: V<sub>R</sub>=100 V，Terminal capacitance: V<sub>R</sub>=100 V, f=1 MHz，Noise equivalent power: V<sub>R</sub>=100 V, λ=λp，unless otherwise noted。1 和 M 之间有空格。截止频率的条件没有写波长，也没有写 RL 和 -3 dB。测量条件没有写上升时间。";

const placeS12271 =
  "手册应用写 Optical power meters、Radiation detectors。产品页正文写 suitable for optical power meters。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s12271SheetLead =
  `手册 ${s12271Sheet}。文件名是 s12271_kpin1085e.pdf。目录号 KPIN1085E03。pdf 信息里的 Title 是 Si PIN photodiode S12271。封面写 Si PIN photodiode，再写 S12271。副题分成两行：Large area, high-speed PIN photodiode for UV，下一行写 to near IR photometry。正文和产品页相同：The S12271 is a high-speed Si PIN photodiode having a large photosensitive area of φ4.1 mm. Using quartz glass as the light input window, this photodiode delivers high sensitivity extending to the UV region and is suitable for optical power meters.。φ 是 U+03C6。特性没有连字符：Quartz glass window、High UV sensitivity、Large photosensitive area: φ4.1 mm、High-speed response: 60 MHz (VR=100 V)。应用写 Optical power meters、Radiation detectors。产品页没有应用栏。结构表封装 TO-8，单位写成 mm。感光面积 φ4.1 mm。有效感光面积 13.2 mm2，2 没有写成上标。反向电压 120 V，符号写成 VR max，没有句号。功耗 50 mW。工作温度 -20 to +60 °C，贮存温度 -55 to +80 °C，° 是 U+00B0。Note 写成 Note:  Exceeding，冒号后面是两个空格。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。光谱范围典型 190 to 1100 nm，峰值 960 nm。光灵敏度条件 λ=λp，最小 0.4 A/W、典型 0.5 A/W。λ=200 nm，最小 0.08 A/W、典型 0.10 A/W。暗电流条件 VR=100 V，典型 0.1 nA、最大 30 nA。温度系数写成 Temperature coefﬁ cient of ID，ﬁ 是 U+FB01，ﬁ 和 cient 之间有一个空格，典型 1.15 times/°C。终端电容条件 VR=100 V, f=1 MHz，1 和 M 之间有空格，典型 10 pF、最大 20 pF。截止频率条件 VR=100 V, RL=50 Ω，Ω 是 U+03A9，下一行写 -3 dB，典型 60 MHz。噪声等效功率条件 λ=λp, VR=100 V，典型写成 1.5 × 10-14，× 两边有空格，指数没有写成上标。单位写成 W/Hz1/2，1/2 没有写成上标。光谱图号 KPINB0386EA，条件 (Typ. Ta=25 °C)。温度特性图号 KPINB0387EA，条件只写 (Typ.)。暗电流图号 KPINB0388EA，纵轴写成 10pA，10 和 pA 之间没有空格。终端电容图号 KPINB0389EA。外形图题写 Dimensional outline (unit: mm)。图上写 φ10.5 ± 0.1、φ12.35 ± 0.1、φ13.9 ± 0.2、Photosensitive area、φ4.1、Quartz glass、Photosensitive surface、2.8 ± 0.2、5.0 ± 0.2、φ0.45、Lead、0.5 max.、(15)、7.5 ± 0.2、Index mark (φ1.4)、φ1.0 max.、Case、Distance from photosensitive area center to cap center、-0.4≤X≤+0.4 和 -0.4≤Y≤+0.4。± 是 U+00B1，≤ 是 U+2264，≤ 两边没有空格。引脚旁的 φ 在图上是直径符号。文本层把 φ0.45 写成 (cid:289)(cid:289)(cid:289)0.45，把 Index mark 写成 Index mark (  1.4)，括号里是两个空格。手册图号是 KPINA0114EA。产品页资源名也是 KPINA0114EA.svg。紫外注意事项的项目符号是 ∙，∙ 是 U+2219。∙ 后面有两个空格。product's 的撇号是 U+2019。末页写 Information described in this material is current as of October, 2015.，October 后面有一个逗号，句号后面有一个空格。最后一行写 Cat. No. KPIN1085E03  Oct. 2015 DN，E03 和 Oct 之间有两个空格。地址写 Higashi-ku。记为约 2015 年 10 月。`;

const s12497Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s12497_s12498_kspd1085e.pdf";

const s12497Measure =
  "规格表没有类型，没有截止频率，没有窗材料，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Typ. 写在温度前面，Photosensitivity: λ=920 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=10 mV，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，unless otherwise noted。10 和 k 之间有空格。测量条件没有写上升时间。";

const placeS12497 =
  "手册应用写 Non-destructive X-ray inspection、General industrial measurement and the like。产品页正文写 non-destructive inspection of baggage and the like and general industrial measurement。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s12497Docs =
  "相关文档里未密封产品注意事项 Precautions / Unsealed products 标 373 KB/PDF，文件名是 kxx-a12014-eng.pdf，这一条出现两次。免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF。金属、陶瓷和塑料产品注意事项 Precautions / Metal, Ceramic, Plastic products 标 290 KB/PDF。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF。技术笔记写成 Technical note / X-ray detectors，标 2.4 MB/PDF，文件名是 x-ray_kmpd9016e.pdf。";

const s12497SheetLead =
  `手册 ${s12497Sheet}。文件名是 s12497_s12498_kspd1085e.pdf。目录号 KSPD1085E02。pdf 信息里的 Title 是 Si photodiodes S12497, S12498。封面写 Si photodiodes，再写 S12497, S12498。副题是一行：A scintillator can be mounted directly on the chip.。正文写 The S12497 and S12498 are Si photodiodes suitable for non-destructive inspection of baggage and the like and general industrial measurement. As they are back-illuminated photodiodes, photosensitive area does not have wires, and therefore a scintillator can be mounted directly on the photodiode.。特性没有连字符：Spectral response range : 400 to 1100 nm，range 和冒号之间有一个空格。Photosensitive area 单独一行，下一行写 S12497: 9.5 × 9.5 mm, S12498: 6.0 × 6.0 mm。Easy scintillator mounting。× 是 U+00D7。应用写 Non-destructive X-ray inspection、General industrial measurement and the like。产品页没有应用栏。结构表左列是 S12497，感光面积 9.5 × 9.5 mm。封装 PWB with pins 和窗材料 None 印在两只中间，单位都是横线。反向电压 10 V，符号写成 VR max，没有句号，条件 Ta=25 °C。工作温度 -20 to +60 °C，贮存温度 -20 to +80 °C，条件写 No dew condensation*，° 是 U+00B0。星号注写成 *，后面是一个空格，再是 U+0007。Note 写成 Note:，冒号后面是 U+0007，再写 Exceeding。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。光谱范围最小 400 nm、最大 1100 nm，典型是横线。峰值 920 nm。光灵敏度条件 λ=540 nm，最小 0.32 A/W、典型 0.36 A/W。λ=920 nm，最小 0.52 A/W、典型 0.57 A/W。短路电流条件 100 lx, 2856 K，最小 60 µA、典型 75 µA，µ 是 U+00B5。暗电流条件 VR=10 mV，典型 50 pA、最大 200 pA。上升时间条件 VR=0 V, RL=1 kΩ，Ω 是 U+03A9，下一行写 10 to 90%, λ=658 nm，典型 15 µs。终端电容条件 VR=0 V, f=10 kHz，最小 750 pF、典型 950 pF、最大 1150 pF。电特性注写成 Note:，冒号后面是两个 U+0007，再写 These products are also available as scintillator-mounted products。光谱图号 KSPDB0360EA，曲线标 S12497, S12498，条件 (Typ. Ta=25 °C)。外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。S12497 图上写 16.0、12.0、Index mark、Photosensitive area、9.5 × 9.5、Photosensitive surface、(0.2)、1.6、(5.0)、(2 ×) ϕ0.45 Lead 和 12.5。ϕ 是 U+03D5，× 是 U+00D7。公差写 Tolerance unless otherwise noted: ±0.2。手册图号是 KSPDA0212EA。产品页资源名也是 KSPDA0212EA.svg。S12498 的外形图号是 KSPDA0213EA。文本层把 Dimensional outlines 和 KSPDB0360EA 印进光谱图一带。相关信息的项目符号是 ∙，∙ 是 U+2219。S12498 是第 141 行，前缀不同，不放进这一页。末页写 Information described in this material is current as of March, 2020.，March 后面有一个逗号。最后一行写 Cat. No. KSPD1085E02 Mar. 2020 DN，E02 和 Mar 之间有一个空格。地址写 Higashi-ku。记为约 2020 年 3 月。`;

const s12498SheetLead =
  `手册仍是 ${s12497Sheet}。文件名是 s12497_s12498_kspd1085e.pdf。目录号 KSPD1085E02。结构表右列是 S12498，感光面积 6.0 × 6.0 mm，× 是 U+00D7。封装 PWB with pins 和窗材料 None 印在两只中间。反向电压 10 V，工作温度 -20 to +60 °C，贮存温度 -20 to +80 °C，两只共用。电特性光谱范围最小 400 nm、最大 1100 nm，典型是横线。峰值 920 nm。光灵敏度条件 λ=540 nm，最小 0.32 A/W、典型 0.36 A/W。λ=920 nm，最小 0.52 A/W、典型 0.57 A/W。短路电流条件 100 lx, 2856 K，最小 15 µA、典型 30 µA，µ 是 U+00B5。暗电流条件 VR=10 mV，典型 10 pA、最大 150 pA。上升时间条件 VR=0 V, RL=1 kΩ，Ω 是 U+03A9，下一行写 10 to 90%, λ=658 nm，典型 15 µs。终端电容条件 VR=0 V, f=10 kHz，最小 330 pF、典型 380 pF、最大 430 pF。光谱图仍是 KSPDB0360EA，曲线标 S12497, S12498。外形图题仍写 Dimensional outlines (unit: mm)，outlines 是复数。S12498 图上写 10.0、8.5、Index mark、Photosensitive area、6.0 × 6.0、Photosensitive surface、(0.2)、1.6、(5.0)、(2 ×) ϕ0.45 Lead 和 7.4。ϕ 是 U+03D5。公差写 Tolerance unless otherwise noted: ±0.2。手册图号是 KSPDA0213EA。产品页资源名也是 KSPDA0213EA.svg。S12497 已经单独成页。末页仍是 March, 2020，Cat. No. KSPD1085E02 Mar. 2020 DN。记为约 2020 年 3 月。`;

const s12698Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s12698_series_kspd1084e.pdf";

const s12698Measure =
  "规格表没有截止频率。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ. 写在温度后面，Photosensitivity: λ=800 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=10 mV，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，unless otherwise noted。10 和 k 之间有空格。测量条件没有写上升时间。";

const placeS12698 =
  "手册应用写 Power monitor for UV light sources、Analytical instruments、Optical measurement equipment。产品页正文写 suitable for applications such as monitoring intense UV light sources。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s12698Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。金属、陶瓷和塑料产品注意事项 Precautions / Metal, Ceramic, Plastic products 标 290 KB/PDF，文件名是 kxx-a12028-eng.pdf。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，文件名是 si_pd_kspd0001e.pdf。技术笔记写成 Technical note / Si photodiodes，标 2.8 MB/PDF，文件名是 si_pd_kspd9001e.pdf。";

const s12698Page =
  "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，只写了一次，末尾没有空格。name=\"description\" 和 og:description 是同一句。sources. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面有一个空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：High UV tolerance, photodiodes for UV monitor。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S12698 series are Si photodiodes that have achieved high reliability for monitoring ultraviolet light by employing a structure that does not use resin. They exhibit low sensitivity deterioration under UV light irradiation and are suitable for applications such as monitoring intense UV light sources.。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。四条写 With UV glass window (hermetically sealed)、High sensitivity in UV region、High reliability for monitoring UV light irradiation、Resin material not used。产品页没有写应用栏。下载标 812 KB/PDF。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents，没有 Notice。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。";

const s12698Chart =
  "光谱图是 jpeg，data-asset 写成 k_s12698_sr_xx,0.jpg，逗号后面是 0。目录名是 03_02_Characteristic Chart，Characteristic 和 Chart 之间有一个空格。coreimg 文件名写成 k-s12698-sr-xx%2C0.jpeg，时间戳 1635494161123。光谱图没有 alt。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。外形图没有 alt。";

const s12698SheetLead =
  `手册 ${s12698Sheet}。文件名是 s12698_series_kspd1084e.pdf。目录号 KSPD1084E12。pdf 信息里的 Title 是 Si photodiodes S12698 series。封面写 Si photodiodes，再写 S12698 series。副题是一行：High UV resistance, photodiodes for UV monitor。产品页和索引二级标题写成 High UV tolerance。正文写 The S12698 series are Si photodiodes that have achieved high reliability for monitoring ultraviolet light. They exhibit low sensitivity deterioration under UV light irradiation and are suitable for applications such as monitoring intense UV light sources.。手册正文没有写 by employing a structure that does not use resin。特性没有连字符：With UV glass window (hermetically sealed)、High sensitivity in UV region、High reliability for monitoring UV light irradiation、No resin that causes outgassing。产品页第四条写成 Resin material not used。应用写 Power monitor for UV light sources、Analytical instruments、Optical measurement equipment。产品页没有应用栏。结构表窗材料 UV glass，六只共用。反向电压 5 V，符号写成 VR max。工作温度 -40 to +100 °C，贮存温度 -55 to +125 °C，° 是 U+00B0，条件标 *1。星号注写成 *1:，冒号后面是 U+0007，下一行写 No dew condensation。Note 写成 Note:，冒号后面是 U+0007，再写 Exceeding。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。光谱范围 190 to 1000 nm，峰值 800 nm，光灵敏度条件 λ=λp，0.38 A/W，六只共用。暗电流温度系数 1.12 times/°C，六只共用。暗电流条件 VR=10 mV。上升时间条件 VR=0 V, RL=1 kΩ，Ω 是 U+2126，λ=655 nm，单位写成 µs，µ 是 U+00B5。终端电容条件 VR=0 V, f=10 kHz。分流电阻写 min.，单位 GΩ。噪声等效功率单位写成 W/Hz1/2，1/2 没有写成上标，× 两边有空格。光谱图号 KSPDB0350EB，条件 (Typ. Ta=25 °C)。紫外照射后光谱变化图号 KSPDB0355EB，条件写成 (Typ. Ta=25 °C, D2 lamp: 30 W, irradiation distance: approx. 70 mm, irradiation time: 1000 h)。温度特性图号 KSPDB0351EC，条件只写 (Typ.)。指向性图号 KSPDB0439EB 标 S12698/-07，KSPDB0440EB 标 S12698-01/-04/-08，KSPDB0441EA 标 S12698-02，条件写成 (Typ. Ta=25 °C, light source: tungsten lamp)。暗电流图号 KSPDB0352EE。终端电容图号 KSPDB0353EE。外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。紫外注意事项的项目符号是 ∙，∙ 是 U+2219。∙ 后面是 U+0007。product's 的撇号是 U+2019。相关产品写 Si photodiode S12698-01Q for UV laser monitor。索引 183 行里没有 S12698-01Q。相关信息写 Precautions / Metal, ceramic, plastic package products，ceramic 和 plastic 是小写。产品页写成 Metal, Ceramic, Plastic。末页写 Information described in this material is current as of October 2026.，October 后面没有逗号。Cat. No. KSPD1084E12 和 Oct. 2026 DN 分成两行。末页写 Created in Japan。记为约 2026 年 10 月。`;
const s12742Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s12742_series_kspd1082e.pdf";

const placeS12742 =
  "手册应用写 Water quality and atmosphere analysis、UV monitors (mercury lamp, etc.)。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。带通滤光片做的是单色光度，不是按波段成像，所以不放在技术下面。";

const s12742Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。金属、陶瓷和塑料产品注意事项 Precautions / Metal, Ceramic, Plastic products 标 290 KB/PDF，文件名是 kxx-a12028-eng.pdf。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，文件名是 si_pd_kspd0001e.pdf。技术笔记写成 Technical note / Si photodiodes，标 2.8 MB/PDF，文件名是 si_pd_kspd9001e.pdf。";

const s12742Chart =
  "光谱图是 svg，data-asset 写成 KSPDB0390.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kspdb0390.svg，时间戳 1708065103300。光谱图没有 alt。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KSPDA0205EA.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kspda0205ea.svg，时间戳 1635494551585。外形图没有 alt。三只共用这两张图。";

const s12742SheetLead =
  `手册 ${s12742Sheet}。文件名是 s12742_series_kspd1082e.pdf。目录号 KSPD1082E08。pdf 信息里的 Title 是 Si photodiodes S12742 series, S16014-220。封面写 Si photodiodes，再写 S12742 series, S16014-220。副题分成两行：Photodiode with a filter for monochromatic light，下一行写 (220, 254, 275 nm) detection。正文写 The S12742 series is a photodiode that has a built-in band-pass filter and is sensitive only to monochromatic light. The series consists of three types with different center sensitively wavelengths: 220 nm, 254 nm, and 275 nm. S16014-220 is a miniaturized photodiode with a built-in bandpass filter and a center sensitivity wavelength of 220 nm. These products have an extremely narrow response wavelength half width (FWHM), allowing accurate photometry with little stray light. They can be customized to support other peak sensitivity wavelengths such as 340 nm and 560 nm.。sensitively 是手册原文。band-pass 有连字符，后面的 bandpass 没有连字符。特性没有连字符：With monochromatic light filter、Narrow spectral response half width (FWHM)、Small package: TO-18 (S16014-220)。应用写 Water quality and atmosphere analysis、UV monitors (mercury lamp, etc.)。产品页没有应用栏。结构表感光面积写成 3.61 × 3.61 mm，× 是 U+00D7，三只共用。产品页和索引写成 3.6 × 3.6 mm。封装 TO-5。S16014-220 感光面积 1.1 × 1.1 mm，封装 TO-18，单位写成横线。反向电压 5 V，符号写成 VR max。工作温度 -20 to +60 °C，贮存温度 -55 to +80 °C，° 是 U+00B0，条件写 No dew condensation*。星号注写成 *，后面是一个空格，再是 U+0007，下一行写 When there is a temperature difference。Note 写成 Note:，冒号后面是 U+0007，再写 Exceeding。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。暗电流条件 VR=10 mV，最大 25 pA，三只共用。暗电流温度系数 1.12 times/°C，三只共用。上升时间条件 VR=0 V, RL=1 kΩ，Ω 是 U+2126，典型 1 µs，µ 是 U+00B5，三只共用。终端电容条件 VR=0 V, f=10 kHz，典型 500 pF，三只共用。分流电阻条件 VR=10 mV，最小 0.4 GΩ、典型 5 GΩ，三只共用。噪声等效功率条件 VR=0 V, λ=λp，单位写成 W/Hz1/2，1/2 没有写成上标。光谱图号 KSPDB0390EB，条件 (Typ. Ta=25 °C)，曲线标 S12742-254、S12742-220, S16014-220 和 S12742-275。产品页资源名写成 KSPDB0390.svg，没有印 EB。暗电流图号 KSPDB0332EB。终端电容图号 KSPDB0335EB。外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。三只共用外形图号 KSPDA0205EA。图上写 ϕ6.1 ± 0.1、ϕ8.3 ± 0.1、ϕ9.15 ± 0.2、Photosensitive area、3.61 × 3.61、Photosensitive surface、9.64 ± 0.2、2.6、0.4 max.、ϕ0.45、Lead、(20)、ϕ5.08 ± 0.2、Case。ϕ 是 U+03D5，± 是 U+00B1。公差写 Tolerance unless otherwise noted: ±0.2。感光面中心对管帽中心写成 -0.3≤X≤+0.3 和 -0.3≤Y≤+0.3，≤ 是 U+2264，≤ 两边没有空格。窗玻璃那句写 The glass window may extend a maximum of 0.2 mm above the upper surface of the cap。S16014-220 的外形图号是 KSPDA0233EA。紫外注意事项的项目符号是 ∙，∙ 是 U+2219。∙ 后面是 U+0007。product's 的撇号是 U+2019。相关信息写 Precautions / Metal, ceramic, plastic package products，ceramic 和 plastic 是小写。产品页写成 Metal, Ceramic, Plastic。手册写 Catalog，产品页写 Selection guide。S16014-220 是第 175 行，前缀不同，不放进这一页。末页写 Information described in this material is current as of February 2025.，February 后面没有逗号。最后一行写 Cat. No. KSPD1082E08 Feb. 2025 DN，E08 和 Feb 之间有一个空格。末页印销售地址，地址写 Chuo-ku。记为约 2025 年 2 月。`;

const s12915Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s12915_series_kspd1086e.pdf";

const placeS12915 =
  "手册应用写 Analytical equipment、Optical measurement equipment, etc.。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s12915Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。金属、陶瓷和塑料产品注意事项 Precautions / Metal, Ceramic, Plastic products 标 290 KB/PDF，文件名是 kxx-a12028-eng.pdf。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，文件名是 si_pd_kspd0001e.pdf。技术笔记写成 Technical note / Si photodiodes，标 2.8 MB/PDF，文件名是 si_pd_kspd9001e.pdf。";

const s12915Page =
  "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes。name=\"description\" 和 og:description 是同一句。environments. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面有一个空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：For visible to IR, general-purpose photometry。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文第一句写 S12915 series have high sensitivity in the visible range to near IR.，series 后面用 have。第二句前是 br，写 They provide higher sensitivity than the S2387 series and can be used in high-humidity environments.。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。三条写 High sensitivity in visible to infrared range、Low dark current、High linearity。产品页没有写应用栏。下载标 520 KB/PDF。没有图注。锚点是 Specifications、Spectral response、Dark current vs. Reverse voltage、Dimensional outline (unit: mm) 和 Related documents，没有 Notice。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。规格表是对照表，表头写 Constitution，中间一列是对应的 S2387，表头写成 Conventional product。窗材料写成 Plastic potting。封装这一行写的是外形尺寸，单位 mm。光谱范围用 ～，～ 是 U+FF5E。工作温度和贮存温度也用 ～，单位 ℃，℃ 是 U+2103。没有封装类别，也没有冷却。测量条件写成一行：Typ. Ta=25 ℃，Photosensitivity: λ=λp，λ 是 U+03BB，Dark current: VR=10 mV，Rise time: VR=0 V, f=10 kHz，Shunt resistance: VR=10 mV，Noise equivalent power: VR=0 V, λ=λp，unless otherwise noted。上升时间条件写成了 f=10 kHz，没有写 RL。测量条件没有写终端电容。";

const s12915SheetLead =
  `手册 ${s12915Sheet}。文件名是 s12915_series_kspd1086e.pdf。目录号 KSPD1086E05。pdf 信息里的 Title 是 Si photodiodes S12915 series。封面写 Si photodiodes，再写 S12915 series。副题是一行：For visible to IR, general-purpose photometry。正文写 These Si photodiodes have high sensitivity in the visible range to near IR. They provide higher sensitivity than the S2387 series and can be used in high-humidity environments.。特性没有连字符：High sensitivity in visible to infrared range、Low dark current、High linearity。应用写 Analytical equipment、Optical measurement equipment, etc.。产品页没有应用栏。结构表窗材料 Epoxy resin，折射率 1.53，封装 ceramic，c 是小写，四只共用。产品页窗材料写成 Plastic potting。有效感光面积单位写成 mm2，2 没有写成上标。反向电压 30 V，符号写成 VR max。工作温度 -20 to +60 °C，贮存温度 -20 to +80 °C，° 是 U+00B0，条件写 * No dew condensation.。星号注下一行行首是 U+0007，再写 When there is a temperature difference。Note 写成 Note:，冒号后面是 U+0007，再写 Exceeding。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。光谱范围 340 to 1100 nm，峰值 960 nm，光灵敏度条件 λ=λp，0.64 A/W，四只共用。暗电流温度系数 1.12 times/°C，四只共用。暗电流条件 VR=10 mV。上升时间条件 VR=0 V, RL=1 kΩ，Ω 是 U+2126，单位写成 µs，µ 是 U+00B5。终端电容条件 VR=0 V, f=10 kHz。分流电阻条件 VR=10 mV，单位 GΩ。噪声等效功率条件 VR=0 V, λ=λp，单位写成 W/Hz1/2，1/2 没有写成上标。光谱图号 KSPDB0363EA，条件 (Typ. Ta=25 °C)，图上写 QE=100%。产品页光谱图资源名写成 KSPBD0371EA,0.svg，KSPBD 的 B 和 D 与手册图号对调。温度特性图号 KSPDB0364EA。暗电流图号 KSPDB0365EA，条件写成 (Typ. Ta=25 ˚C)，˚ 是 U+02DA。高温高湿图题写 Changes to spectral sensitivity due high temperature and high humidity，due 后面没有 to，条件写成 (Typ. Ta=85 °C, humidity: 85%, time: 1000 h)，图号 KSPDB0366EB。外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。文本层还印出 S1337 和 S2387 的外形图题。相关产品表标题写 Products corresponding to current products，把 S2387-16R、S2387-33R、S2387-66R、S2387-1010R 分别对应到这四只。S2387 已经单独成页。相关信息写 Metal, ceramic, plastic package products，前面没有 Precautions /。产品页写成 Precautions / Metal, Ceramic, Plastic products。手册写 Technical note，产品页写 Selection guide。末页写 Information described in this material is current as of September 2024.，September 后面没有逗号。最后一行写 Cat. No. KSPD1086E05 Sep. 2024 DN，E05 和 Sep 之间有一个空格。末页印销售地址，地址写 Chuo-ku。记为约 2024 年 9 月。`;

const s13337Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s13337-01_kpin1095e.pdf";

const s13337Measure =
  "规格表没有类型，没有上升时间，也没有窗材料。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ. 写在温度后面，Photosensitivity: λ=λp，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=10 V，Cutoff frequency: V<sub>R</sub>=10 V, R<sub>L</sub>=50 Ω，Ω 是 U+03A9，λ=830 nm, -3 dB，Terminal capacitance: V<sub>R</sub>=10 V, f=1 MHz，Noise equivalent power: V<sub>R</sub>=10 V, λ=λp，unless otherwise noted。1 和 M 之间有空格。";

const placeS13337 =
  "手册应用写 LD monitor、Optical measurement equipment。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s13337Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。表面贴装产品注意事项 Precautions / Surface mount type products 标 407 KB/PDF，文件名是 kxx-a12029-eng.pdf。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，文件名是 si_pd_kspd0001e.pdf。技术笔记写成 Technical note / Si photodiodes，标 2.8 MB/PDF，文件名是 si_pd_kspd9001e.pdf。";

const s13337SheetLead =
  `手册 ${s13337Sheet}。文件名是 s13337-01_kpin1095e.pdf。目录号 KPIN1095E01。pdf 信息里的 Title 是 Si PIN photodiode S13337-01。封面写 Si PIN photodiode，再写 S13337-01。副题是一行：Si PIN photodiode for UV to near infrared region。正文写 The S13337-01 is a surface mount type Si PIN photodiode in a ceramic package with glass. This achieves high-speed response in the UV to near infrared region.。特性没有连字符：High-speed response、Surface mount type, compact, chip carrier package、Compatible with lead-free reflow soldering。应用写 LD monitor、Optical measurement equipment。产品页没有应用栏。结构表感光面积写成 ϕ0.8 mm，ϕ 是 U+03D5。产品页和索引写成 φ0.8 mm，φ 是 U+03C6。封装 Ceramic。窗材料 Borosilicate glass。反向电压 20 V，符号写成 VR，没有 max。工作温度 -25 to +85 °C，贮存温度 -40 to +100 °C，° 是 U+00B0，条件写 No dew condensation*1。焊接温度 240 (3 times)*2。星号注写成 *1: W，下一行 hen 前面是 U+0007。注 *2 写 Reflow soldering, JEDEC J-STD-020 MSL 2, see P.4。Note 写成 Note: E，E 后面是 U+0007，再是一个空格，再写 xceeding。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。光谱范围典型 320 to 1000 nm，最小和最大是横线。峰值 800 nm。光灵敏度条件 λ=λp，最小 500 mA/W、典型 570 mA/W。暗电流条件 VR=10 V，典型 3 pA、最大 500 pA。温度系数符号写成 ICID，典型 1.15 times/°C。截止频率条件分成两行：VR=10 V, RL=50 Ω，Ω 是 U+03A9，下一行写 λ=830 nm, -3 dB，典型 500 MHz。终端电容条件 VR=10 V, f=1 MHz，典型 3 pF。噪声等效功率条件 VR=10 V, λ=λp，典型写成 3.1 × 10-15，× 两边有空格，指数没有写成上标。单位写成 W/Hz1/2，1/2 没有写成上标。光谱图号 KPINB0453EA，条件 (Typ. Ta=25 °C)，图上写 QE=100%。温度特性图号 KPINB0454EA，条件只写 (Typ.)。暗电流图号 KPINB0455EA。文本层把暗电流图条件写成 (Typ. Ta=25 ˚C)，˚ 是 U+02DA。终端电容图号 KPINB0456EA，条件写成 (Typ. Ta=25 °C, f=1 MHz)。频率响应图号 KPINB0457EA，条件写成 (Typ. Ta=25 °C, λ=830 nm, VR=10 V, RL=50 Ω)。指向性图号 KPINB0458EA，条件写成 (Typ. Ta=25 °C, light source: tungsten lamp)。外形图题写 Dimensional outline (unit: mm)，outline 是单数。图号 KPINA0127EA。图上感光面写成 ɸ0.8，ɸ 是 U+0278。图上写 Index mark、4.5、3.0、3.8、(0.25)、(0.25)、Borosilicate glass、Photosensitive surface、1.5 ± 0.15、0.5、1.0、0.82、(6 ×) 0.5、1.25、2.0、1.25、NC、Cathode、Anode、(1.9)、(6 ×) R0.2。± 是 U+00B1，≤ 是 U+2264。公差写 Tolerance unless otherwise noted: ±0.1。芯片位置写成 Chip position accuracy with respect to package center，下一行写 -0.2≤X≤+0.2 和 -0.2≤Y≤+0.2。推荐焊盘图号 KPINC0041EA。回流焊图号 KSPDB0400EB。相关信息的项目符号是 ⸱，⸱ 是 U+2E31。手册写 Surface mount type products，前面没有 Precautions /。产品页写成 Precautions / Surface mount type products。末页写 Information described in this material is current as of March 2023.，March 后面没有逗号。最后一行写 Cat. No. KPIN1095E01 Mar. 2023 DN，E01 和 Mar 之间有一个空格。末页印 Optical Semiconductor Sales，地址写 Chuo-ku。记为约 2023 年 3 月。`;

const s13773Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s13773_s15193_kpin1088e.pdf";

const s13773PageUrl =
  "https://www.hamamatsu.com/us/en/product/optical-sensors/distance-position-sensor/lidar-sensor/si-photodiode-for-lidar/S13773.html";

const s13773Measure =
  "规格表没有类型，没有上升时间，没有噪声等效功率，也没有窗材料。没有封装类别这一行。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ. 写在温度后面，Photosensitivity: λ=λp，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=10 V，Cutoff frequency: V<sub>R</sub>=10 V, R<sub>L</sub>=50 Ω，Ω 是 U+03A9，Ω 后面是逗号，逗号后面没有空格，再写 -3 dB，Terminal capacitance: λ=830 nm V<sub>R</sub>=10 V, f=10 MHz，λ=830 nm 和 VR 之间没有逗号，unless otherwise noted。截止频率条件没有写 λ=830 nm。10 和 M 之间有空格。";

const placeS13773 =
  "手册应用写 Distance measurement laser monitor、Light monitor (from visible to near infrared region)。产品页 keywords 写 Si photodiodes for LiDAR。LiDAR 索引说明写 Standard products are automotive-grade, meeting the reliability requirements for high temperature environments，并写 unique automotive LiDAR market requirements。所以放在汽车下面。没有写 TOF，也没有写飞行时间。这是单点探测器，没有深度图。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s13773Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。表面贴装产品注意事项 Precautions / Surface mount type products 标 407 KB/PDF，文件名是 kxx-a12029-eng.pdf。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，文件名是 si_pd_kspd0001e.pdf。技术笔记写成 Technical note / Si photodiodes，标 2.8 MB/PDF，文件名是 si_pd_kspd9001e.pdf。";

const s13773SheetLead =
  `手册 ${s13773Sheet}。文件名是 s13773_s15193_kpin1088e.pdf。目录号 KPIN1088E05。pdf 信息里的 Title 是 Si PIN photodiodes S13773, S15193。封面写 Si PIN photodiode，再写 S13773 和 S15193。副题是一行：Surface mount type, high-speed Si photodiodes，photodiodes 是复数。产品页和索引二级标题写成 Si photodiode，是单数。正文写 The S13773 and S15193 are Si PIN photodiodes with sensitivities in the visible to near infrared range and are compatible with lead-free solder reflow. The S13773 features high-speed response while the S15193 features improved near infrared sensitivity. They are suitable for distance measurement laser monitoring.。特性没有连字符：High-speed response: 500 MHz (VR=10 V)、High sensitivity in the near IR region: 0.64 A/W，下一行写 (S15193, λ=920 nm)、Surface mount type、High reliability (wide temperature range)、Compatible with lead-free solder reflow。第二条行首的 H 被拆开，文本层先印出 igh，H 在下一处。应用写 Distance measurement laser monitor、Light monitor (from visible to near infrared region)。产品页没有应用栏。结构表感光面积写成 ɸ0.8 mm，ɸ 是 U+0278。产品页和索引写成 φ0.8 mm，φ 是 U+03C6。封装 Glass epoxy。窗材料 Silicone resin。反向电压 20 V，符号写成 VR max。工作温度 -40 to +100 °C，贮存温度 -40 to +100 °C，° 是 U+00B0，条件写 No dew condensation*1。焊接条件写成 JEDEC J-STD-033C MSL 2a，值写成 Peak temperature: 260 °C, 3 times*2。星号注写成 *1: W，下一行 hen 前面是 U+0007。注 *2 写 See P.5. JEDEC J-STD-020 MSL 2a。Note 写成 Note:，冒号后面是 U+0007，再写 Exceeding。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。S15193 表头写成 NEW S15193。光谱范围典型 380 to 1000 nm，最小和最大是横线，两只共用。S13773 峰值 800 nm。光灵敏度条件 λ=λp，最小 0.5 A/W、典型 0.54 A/W。暗电流条件 VR=10 V，典型 10 pA、最大 500 pA，两只共用。暗电流温度系数符号写成 ΔTID，Δ 是 U+0394，典型 1.15 times/°C，两只共用。截止频率条件分成两行：λ=830 nm, VR=10 V，下一行写 RL=50 Ω, -3 dB，Ω 是 U+03A9，典型 500 MHz。终端电容条件 VR=10 V, f=10 kHz，典型 3 pF、最大 4 pF。噪声等效功率条件 VR=10 V, λ=λp，典型写成 1.1 × 10-14，最大写成 8.3 × 10-14，× 两边有空格，指数没有写成上标。单位写成 W/Hz1/2，1/2 没有写成上标。光谱图号 KPINB0406EC，条件 (Typ. Ta=25 °C)，图上写 QE=100%，曲线标 S15193 和 S13773。温度特性图号 KPINB0407EC，条件只写 (Typ.)。S13773 线性图条件写成 (Ta=25 °C, λ=830 nm, VR=0 V, RL=50 Ω)，没有写 Typ.，图号 KPINB0408EA。S15193 线性图条件写成 (Typ. Ta=25 °C, λ=785nm, VR=0 V, RL=0 Ω)，785 和 nm 之间没有空格，图号 KPINB0432EA。频率特性图号 KPINB0409EB，条件写成 (Typ. Ta=25 °C, λ=830 nm, VR=10 V, RL=50 Ω)。截止频率对反向电压图号 KPINB0410EC，条件写成 (Typ. Ta=25 °C, λ=830 nm, RL=50 Ω)，Ω 是 U+2126。暗电流图号 KPINB0411EC，条件 (Typ. Ta=25 °C)。终端电容图号 KPINB0412EA，条件写成 (Typ. Ta=25 °C, f=1 MHz)。指向性图号 KPINB0413EA，条件写成 (Typ. light source: tungsten lamp)。外形图题写 Dimensional outline (unit: mm)，outline 是单数。图号 KPINA0119EB。图上感光面写成 ɸ0.8，ɸ 是 U+0278。图上写 Photosensitive area、3.1、Side A、Photosensitive surface、(0.35)、1.8、(0.65)、Side B、(1.3 × 1.3)、1.2、1.5、1.2、1.6、0.31、1.0、(0.29)、Anode、Index、0.6、0.85、0.85、0.6、0.70、1.4。× 是 U+00D7。公差写 Tolerance: ±0.2 unless otherwise noted，± 是 U+00B1。并写 Values in parentheses indicate reference values.、* Side of the element、* There is exposed wiring on side A and side B.。推荐焊盘图题写 Recommended land pattern。包装图号 KPINC0027EA。回流焊图号 KMPDB0405EB。包装写 1000 pcs/reel。相关产品写 Metal package S5972 和 Bare chip type S5972-04。S5972 已经单独成页。相关信息的项目符号是 ∙，∙ 是 U+2219。∙ 后面是 U+0007。手册写 Surface mount type products，前面没有 Precautions /。产品页写成 Precautions / Surface mount type products。手册写 Technical information，下一行写 Si photodiodes / Application circuit examples。产品页写 Selection guide 和 Technical note。末页写 The content of this document is current as of November 2019.，November 后面没有逗号。最后一行写 Cat. No. KPIN1088E05 Nov. 2019 DN，E05 和 Nov 之间有一个空格。末页印 Solid State Division，地址写 Higashi-ku。S15193 是第 170 行，前缀不同，不放进这一页。记为约 2019 年 11 月。`;

const s13954Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s13954-01ct_kspd1088e.pdf";

const s13954Measure =
  "规格表没有类型，没有上升时间，没有噪声等效功率，也没有窗材料。表头 Package category 的 c 是小写。测量条件先写一行：Ta=25 ℃，℃ 是 U+2103，Typ. 写在温度后面，unless otherwise noted，后面有一个逗号，然后是 br。下一行写 Photosensitivity: λ=λp，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=3 V，Cutoff frequency: V<sub>R</sub>=3 V, R<sub>L</sub>=50 Ω，Ω 是 U+03A9，Terminal capacitance: V<sub>R</sub>=3 V, f=1 MHz。截止频率条件没有写 λ=650 nm，也没有写 -3 dB。1 和 M 之间有空格。";

const placeS13954 =
  "手册应用写 Laser power monitoring, etc.。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF，也没有写飞行时间。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s13954Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。表面贴装产品注意事项 Precautions / Surface mount type products 标 407 KB/PDF，文件名是 kxx-a12029-eng.pdf。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，文件名是 si_pd_kspd0001e.pdf。技术笔记写成 Technical note / Si photodiodes，标 2.8 MB/PDF，文件名是 si_pd_kspd9001e.pdf。";

const s13954SheetLead =
  `手册 ${s13954Sheet}。文件名是 s13954-01ct_kspd1088e.pdf。目录号 KSPD1088E01。pdf 信息里的 Title 是 Si PIN photodiode S13954-01CT。封面写 Si PIN photodiode，再写 S13954-01CT。副题分成两行：High-speed response and wide temperature，下一行写 range。产品页二级标题写成 Applicable to lead-free solder reﬂow and wide temperature range，ﬂ 是 U+FB02。索引 productExp 写 Suitable for lead-free solder reflow, operating/storage temperature: -40 to +125 °C。正文可见文字写 The S13954-01CT is a photodiode that has an extremely wide operating and storage temperature range (-40 to +125 °C). A high-speed response (230 MHz typ.) is achieved.。文本层把 high-speed 写成 highspeed，中间没有连字符。特性没有连字符：High-speed response: 230 MHz，下一行写 (VR=3 V, RL=50 Ω, λ=650 nm, -3 dB)、Operating/storage temperature: -40 to +125 °C、Surface mount type, small and thin leadless package、Photosensitive area: ϕ1.5 mm、Suitable for lead-free solder reflow。ϕ 是 U+03D5。应用写 Laser power monitoring, etc.。产品页没有应用栏。结构表感光面积写成 ϕ1.5 mm，ϕ 是 U+03D5。产品页规格表和索引写成 φ1.5 mm，φ 是 U+03C6。封装 Epoxy/Glass。产品页和索引显示写成 Glass epoxy。索引封装的值写成 Glass。窗材料 Silicone resin。反向电压 10 V，符号写成 VR max.，max 后面有句点。工作温度 -40 to +125 °C，贮存温度 -40 to +125 °C，° 是 U+00B0。回流焊条件符号写成 Tsol，值写成 Peak temperature: 260 °C, twice (see P.5)。注 *1 写 JEDEC level 4。Note 写成 Note: Exceeding，冒号后面有一个空格。电特性表头把 characteristics 写成 characterisitcs，Ta=25 °C。光谱范围典型 320 to 1000 nm，最小和最大是横线。峰值 780 nm。光灵敏度条件 λ=λp，最小 0.4 A/W、典型 0.5 A/W。暗电流条件 VR=3 V，典型 0.01 nA、最大 1 nA。温度系数写成 Temperature coeﬃcient of ID，ﬃ 是 U+FB03，符号 TCID，典型 1.12 times/°C。截止频率符号写成 tr，条件分成两行：VR=3 V, RL=50 Ω，Ω 是 U+03A9，下一行写 λ=650 nm, -3 dB，最小 125 MHz、典型 230 MHz。Cutoff 的 ff 写成 ﬀ，ﬀ 是 U+FB00。终端电容条件 VR=3 V, f=1 MHz，典型 13 pF、最大 25 pF。没有噪声等效功率。光谱图号 KPINB0423EA，条件 (Typ. Ta=25 °C)，图上写 QE=100%。温度特性图号 KPINB0424EA，条件只写 (Typ.)。暗电流图号 KPINB0425EA，条件 (Typ. Ta=25 °C)。终端电容图号 KPINB0426EA，条件 (Typ. Ta=25 °C)。频率特性图号 KPINB0427EA，条件写成 (Typ. Ta=25 ℃, VR=3 V, λ=650 nm, RL=50 Ω)，℃ 是 U+2103。指向性图号 KPINB0428EA，条件写成 (Typ. Ta=25 °C, light source: tungsten lamp)。外形图题写 Dimensional outline (unit: mm)，outline 是单数。图号 KPINA0123EA。图上感光面写成 ɸ1.5，ɸ 是 U+0278。图上写 Cathode index、5.7、(4.6)、Photosensitive area、Photosensitive surface、(3.1)、4.0、1.4 ± 0.2、0.95、(0.55)、1.05、3.3、1.05、(2 ×) R0.3、0.8、2.5。× 是 U+00D7，± 是 U+00B1。公差写 Tolerance unless otherwise noted: ±0.15, ±2°。芯片位置写成 Chip position accuracy with respect to package center，下一行写 X, Y ≤ 0.2, θ ≤ ±2°，≤ 是 U+2264，θ 是 U+03B8。推荐焊盘图号 KPINC0034EA，图上写 (6.5)、(3.2)、(2.8)。包装图号 KPINC0035EA。包装写 2000 pcs/reel。回流焊图号 KPINB0385EB。相关信息的项目符号是 ∙，∙ 是 U+2219。手册写 Surface mount type products，前面没有 Precautions /。产品页写成 Precautions / Surface mount type products。手册写 Technical information，下一行写 Si photodiode / Application circuit examples，photodiode 是单数。产品页写 Selection guide 和 Technical note。末页写 Information described in this material is current as of January 2021.，January 后面没有逗号。最后一行写 Cat. No. KSPD1088E01 Jan. 2021 DN，E01 和 Jan 之间有一个空格。末页印 Solid State Division，地址写 Higashi-ku。记为约 2021 年 1 月。`;

const s13955Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s13955-01_etc_kspd1087e.pdf";

const s13955Measure =
  "规格表没有类型，没有截止频率，没有噪声等效功率，也没有窗材料。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Photosensitivity: λ=920 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=10 mV，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kH，kH 后面没有 z，unless otherwise noted。测量条件没有写上升时间。";

const placeS13955 =
  "手册应用写 General industrial measurement、X-ray test equipment。正文还写 non-destructive X-ray inspection equipment。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF，也没有写飞行时间。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s13955Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。未密封产品注意事项 Precautions / Unsealed products 标 373 KB/PDF，文件名是 kxx-a12014-eng.pdf。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，文件名是 si_pd_kspd0001e.pdf。技术笔记写成 Technical note / Si photodiodes，标 2.8 MB/PDF，文件名是 si_pd_kspd9001e.pdf。";

const s13955SheetLead =
  `手册 ${s13955Sheet}。文件名是 s13955-01_etc_kspd1087e.pdf。目录号 KSPD1087E03。pdf 信息里的 Title 是 Si photodiodes S13955-01, S13956-01, S13957-01。封面写 Si photodiodes，再写 S13955-01、S13956-01 和 S13957-01。副题是一行：Back-illuminated photodiodes with CSP structure。正文写 A scintillator can be coupled directly on the chip by using a back-illuminated photodiode. It is designed with minimal dead space around the product. This makes it possible to arrange multiple products side by side.。特性没有连字符：Spectral response range: 400 to 1100 nm、Package size: 7.52 × 7.52 mm (S13955-01)，下面两行写 3 × 3 mm (S13956-01) 和 5 × 5 mm (S13957-01)、Easy coupling with a scintillator。特性第二条和第三条行首是 U+0007。说明写 Because there are no wires in the photosensitive area and the optical coupling efficiency with an scintillator can be maximized, it suitable for non-destructive X-ray inspection equipment.。an scintillator 和 it suitable 是手册原文。应用写 General industrial measurement、X-ray test equipment。产品页没有应用栏。结构表这一只封装尺寸 7.52 × 7.52 mm，元件尺寸 7.37 × 7.37 mm，感光面积 6.97 × 6.97 mm，× 是 U+00D7。封装 Glass epoxy，三只共用这一格。产品页和索引感光面积也写成 6.97 × 6.97 mm。索引 productExp 把乘号写成普通字母 x。最大反向电压 10 V，符号写成 VR max，条件 Ta=25 °C，° 是 U+00B0。工作温度 -20 to +60 °C，贮存温度 -20 to +80 °C。回流焊条件符号写成 Tsol，条件写 JEDEC level 5a，值写成 Peak temperature: 260 °C (see P.4)。Note 写成 Note:，冒号后面是 U+0007，再写 Exceeding。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。光谱范围 400 to 1100 nm，峰值 960 nm，三只共用。光灵敏度 λ=540 nm 最小 0.38 A/W、典型 0.42 A/W，λ=920 nm 最小 0.55 A/W、典型 0.61 A/W，三只共用。短路电流条件 100 lx, 2856 K，这一只最小 36 µA、典型 46 µA，µ 是 U+00B5。暗电流条件 VR=10 mV，典型 50 pA、最大 1000 pA。上升时间符号写成 tr，条件分成两行：VR=0 V, RL=1 kΩ，Ω 是 U+2126，下一行写 λ=650 nm，典型 15 µs，三只共用。终端电容条件 VR=0 V, f=10 kHz，最小 300 pF、典型 500 pF、最大 700 pF。没有噪声等效功率。光谱图号 KSPDB0367EA，条件 (Typ. Ta=25 °C)，图上写 QE=100%。外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。这一只图号 KSPDA0214EA。图上写 7.52 ± 0.1、(7.37)、(0.25)、1.0 ± 0.2、6.17、Photosensitive surface、Photosensitive area、6.97 × 6.97、0.15、(0.1)、PWB、Cathode、Anode。± 是 U+00B1。公差写 Tolerance unless otherwise noted: ±0.1。推荐焊盘图号 KSPDC0090EA，图上写 6.17、3.085、(× 8) ɸ1.0，ɸ 是 U+0278。回流焊图号 KPINB0385EB。相关信息的项目符号是 ∙，∙ 是 U+2219。手册写 Unsealed product / Precautions。产品页写成 Precautions / Unsealed products。手册相关信息地址写成 www.hamamatsu.com/sp/ssd/doc_ja.html。手册写 Technical information，下一行写 Si photodiode。末页写 Information described in this material is current as of September 2023.，September 后面没有逗号。最后一行写 Cat. No. KSPD1087E03 Sep. 2023 DN，E03 和 Sep 之间有一个空格。末页印 Solid State Division，地址写 Higashi-ku。S13956-01 是第 159 行，S13957-01 是第 160 行，前缀不同，不放进这一页。记为约 2023 年 9 月。`;

const s13956SheetLead =
  `手册 ${s13955Sheet}。文件名是 s13955-01_etc_kspd1087e.pdf。目录号 KSPD1087E03。pdf 信息里的 Title 是 Si photodiodes S13955-01, S13956-01, S13957-01。封面写 Si photodiodes，再写 S13955-01、S13956-01 和 S13957-01。副题是一行：Back-illuminated photodiodes with CSP structure。正文写 A scintillator can be coupled directly on the chip by using a back-illuminated photodiode. It is designed with minimal dead space around the product. This makes it possible to arrange multiple products side by side.。特性没有连字符：Spectral response range: 400 to 1100 nm、Package size: 7.52 × 7.52 mm (S13955-01)，下面两行写 3 × 3 mm (S13956-01) 和 5 × 5 mm (S13957-01)、Easy coupling with a scintillator。特性第二条和第三条行首是 U+0007。说明写 Because there are no wires in the photosensitive area and the optical coupling efficiency with an scintillator can be maximized, it suitable for non-destructive X-ray inspection equipment.。an scintillator 和 it suitable 是手册原文。应用写 General industrial measurement、X-ray test equipment。产品页没有应用栏。结构表这一只封装尺寸 3 × 3 mm，元件尺寸 2.8 × 2.8 mm，感光面积 2.5 × 2.5 mm，× 是 U+00D7。封装 Glass epoxy，三只共用这一格。产品页和索引感光面积也写成 2.5 × 2.5 mm。索引 productExp 写成 package area: 3 x 3 mm，乘号是普通字母 x。S13955-01 的索引写成 package size。最大反向电压 10 V，符号写成 VR max，条件 Ta=25 °C，° 是 U+00B0。工作温度 -20 to +60 °C，贮存温度 -20 to +80 °C。回流焊条件符号写成 Tsol，条件写 JEDEC level 5a，值写成 Peak temperature: 260 °C (see P.4)。Note 写成 Note:，冒号后面是 U+0007，再写 Exceeding。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。光谱范围 400 to 1100 nm，峰值 960 nm，三只共用。光灵敏度 λ=540 nm 最小 0.38 A/W、典型 0.42 A/W，λ=920 nm 最小 0.55 A/W、典型 0.61 A/W，三只共用。短路电流条件 100 lx, 2856 K，这一只最小 4.5 µA、典型 5.5 µA，µ 是 U+00B5。暗电流条件 VR=10 mV，典型 10 pA、最大 300 pA。上升时间符号写成 tr，条件分成两行：VR=0 V, RL=1 kΩ，Ω 是 U+2126，下一行写 λ=650 nm，典型 15 µs，三只共用。终端电容条件 VR=0 V, f=10 kHz，最小 40 pF、典型 60 pF、最大 90 pF。没有噪声等效功率。光谱图号 KSPDB0367EA，条件 (Typ. Ta=25 °C)，图上写 QE=100%。外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。这一只图号 KSPDA0215EA。图上写 3.0 ± 0.1、(2.8)、(0.25)、0.5 ± 0.15、2.2、Photosensitive surface、Photosensitive area、2.5 × 2.5、0.15、(0.1)、PWB、Cathode、Anode。± 是 U+00B1。公差写 Tolerance unless otherwise noted: ±0.15。推荐焊盘图号 KSPDC0091EA，图上写 2.2、1.1、(8 ×) 0.6。回流焊图号 KPINB0385EB。相关信息的项目符号是 ∙，∙ 是 U+2219。手册写 Unsealed product / Precautions。产品页写成 Precautions / Unsealed products。手册相关信息地址写成 www.hamamatsu.com/sp/ssd/doc_ja.html。手册写 Technical information，下一行写 Si photodiode。末页写 Information described in this material is current as of September 2023.，September 后面没有逗号。最后一行写 Cat. No. KSPD1087E03 Sep. 2023 DN，E03 和 Sep 之间有一个空格。末页印 Solid State Division，地址写 Higashi-ku。S13955-01 已经单独成页。S13957-01 是第 160 行，前缀不同，不放进这一页。记为约 2023 年 9 月。`;

const s13957SheetLead =
  `手册 ${s13955Sheet}。文件名是 s13955-01_etc_kspd1087e.pdf。目录号 KSPD1087E03。pdf 信息里的 Title 是 Si photodiodes S13955-01, S13956-01, S13957-01。封面写 Si photodiodes，再写 S13955-01、S13956-01 和 S13957-01。副题是一行：Back-illuminated photodiodes with CSP structure。正文写 A scintillator can be coupled directly on the chip by using a back-illuminated photodiode. It is designed with minimal dead space around the product. This makes it possible to arrange multiple products side by side.。特性没有连字符：Spectral response range: 400 to 1100 nm、Package size: 7.52 × 7.52 mm (S13955-01)，下面两行写 3 × 3 mm (S13956-01) 和 5 × 5 mm (S13957-01)、Easy coupling with a scintillator。特性第二条和第三条行首是 U+0007。说明写 Because there are no wires in the photosensitive area and the optical coupling efficiency with an scintillator can be maximized, it suitable for non-destructive X-ray inspection equipment.。an scintillator 和 it suitable 是手册原文。应用写 General industrial measurement、X-ray test equipment。产品页没有应用栏。结构表这一只封装尺寸 5 × 5 mm，元件尺寸 4.86 × 4.86 mm，感光面积 4.7 × 4.7 mm，× 是 U+00D7。封装 Glass epoxy，三只共用这一格。产品页和索引感光面积也写成 4.7 × 4.7 mm。索引 productExp 写成 package area: 5 x 5 mm，乘号是普通字母 x。S13955-01 的索引写成 package size。最大反向电压 10 V，符号写成 VR max，条件 Ta=25 °C，° 是 U+00B0。工作温度 -20 to +60 °C，贮存温度 -20 to +80 °C。回流焊条件符号写成 Tsol，条件写 JEDEC level 5a，值写成 Peak temperature: 260 °C (see P.4)。Note 写成 Note:，冒号后面是 U+0007，再写 Exceeding。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。光谱范围 400 to 1100 nm，峰值 960 nm，三只共用。光灵敏度 λ=540 nm 最小 0.38 A/W、典型 0.42 A/W，λ=920 nm 最小 0.55 A/W、典型 0.61 A/W，三只共用。短路电流条件 100 lx, 2856 K，这一只最小 18 µA、典型 22 µA，µ 是 U+00B5。暗电流条件 VR=10 mV，典型 40 pA、最大 1000 pA。上升时间符号写成 tr，条件分成两行：VR=0 V, RL=1 kΩ，Ω 是 U+2126，下一行写 λ=650 nm，典型 15 µs，三只共用。终端电容条件 VR=0 V, f=10 kHz，最小是横线、典型 230 pF、最大 350 pF。没有噪声等效功率。光谱图号 KSPDB0367EA，条件 (Typ. Ta=25 °C)，图上写 QE=100%。外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。这一只图号 KSPDA0216EA。图上写 5.0 ± 0.1、(4.86)、(0.25)、1.0 ± 0.2、3.6、1.8、Photosensitive surface、Photosensitive area、4.7 × 4.7、0.15、(0.1)、PWB、Cathode、Anode。± 是 U+00B1。公差写 Tolerance unless otherwise noted: ±0.15。推荐焊盘图号 KSPDC0092EA，图上写 3.6、1.8、(× 8) ɸ1.0，ɸ 是 U+0278。回流焊图号 KPINB0385EB。相关信息的项目符号是 ∙，∙ 是 U+2219。手册写 Unsealed product / Precautions。产品页写成 Precautions / Unsealed products。手册相关信息地址写成 www.hamamatsu.com/sp/ssd/doc_ja.html。手册写 Technical information，下一行写 Si photodiode。末页写 Information described in this material is current as of September 2023.，September 后面没有逗号。最后一行写 Cat. No. KSPD1087E03 Sep. 2023 DN，E03 和 Sep 之间有一个空格。末页印 Solid State Division，地址写 Higashi-ku。S13955-01 和 S13956-01 已经单独成页，前缀不同，不放进这一页。记为约 2023 年 9 月。`;

const s13993Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s13993_kpin1092e.pdf";

const s13993Measure =
  "规格表没有类型，没有光谱范围，没有光灵敏度，没有上升时间，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Dark current: V<sub>R</sub>=70 mV，Terminal capacitance: V<sub>R</sub>=70 V, f=10 kHz，unless otherwise noted。暗电流条件写成 70 mV。手册暗电流条件写成 VR=70 V。测量条件没有写截止频率。";

const placeS13993 =
  "手册应用写 Direct X-ray detection、Radiation detection，下一行写 (gamma-rays, beta-rays, charged particles, etc.)。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF，也没有写飞行时间。产品页图题写 Photosensitivity vs. X-ray energy，是一条对 X 射线能量的灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s13993Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。金属、陶瓷和塑料产品注意事项 Precautions / Metal, Ceramic, Plastic products 标 290 KB/PDF，文件名是 kxx-a12028-eng.pdf。未密封产品注意事项 Precautions / Unsealed products 标 373 KB/PDF，文件名是 kxx-a12014-eng.pdf。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，文件名是 si_pd_kspd0001e.pdf。技术笔记写成 Technical note / X-ray detectors，标 2.4 MB/PDF，文件名是 x-ray_kmpd9016e.pdf。";

const s13993SheetLead =
  `手册 ${s13993Sheet}。文件名是 s13993_kpin1092e.pdf。目录号 KPIN1092E03。pdf 信息里的 Title 是 Si PIN photodiode S13993。封面写 Si PIN photodiode，再写 S13993。副题分成两行：Large-area Si PIN photodiode for direct，下一行写 radiation detection。正文写 The S13993 is an unsealed type large-area Si PIN photodiode for direct radiation detection. Since the photosensitive area is coated with Al, there is no sensitivity in the ultraviolet to near infrared region.。特性没有连字符：High quantum efficiency、High energy resolution、Low capacitance。应用写 Direct X-ray detection、Radiation detection，下一行写 (gamma-rays, beta-rays, charged particles, etc.)。Radiation 的 R 被拆开，文本层先印出 adiation，R 在下一处。产品页没有应用栏。结构表感光面积 10 × 10 mm，× 是 U+00D7。耗尽层厚度 0.3 mm。封装 Ceramic。窗材料 None。产品页和索引感光面积也写成 10 × 10 mm。反向电压 100 V，符号写成 VR，没有写 max。绝对最大额定值表头写 Absolute maximum ratings (Ta=25 °C)，° 是 U+00B0。工作温度 -20 to +60 °C，贮存温度 -20 to +80 °C，条件写 No dew condensation*1。注 *1 写成 *1:，冒号后面是 U+0007，再写 When。注里把 reliability 写成 relaiability。Note 写成 Note: E，E 后面换行，下一行行首是 U+0007，再写 xceeding。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。X 射线能量最大 50 keV，最小和典型是横线。暗电流条件 VR=70 V，典型 2 nA、最大 6 nA。温度系数符号写成 TCID，条件 VR=70 V，典型 1.12 times/°C。文本层把 TCID 抽成 ICID。截止频率符号写成 fc，条件分成两行：VR=70 V, RL=50 Ω，Ω 是 U+03A9，下一行写 λ=780 nm, -3 dB，λ 是 U+03BB，典型 40 MHz。注 *2 写 Without Al coating on photosensitive area。终端电容条件 VR=70 V, f=10 kHz，典型 40 pF、最大 60 pF。没有噪声等效功率。产品页图题写 Photosensitivity vs. X-ray energy (theoretical value)。手册图号 KPINB0437EA，条件 (Ta=25 °C)，没有写 Typ.。暗电流图号 KPINB0438EA，条件 (Typ. Ta=25 °C)。终端电容图号 KPINB0439EA，条件写成 (Typ. Ta=25 °C, f=10 kHz)。外形图题写 Dimensional outline (unit: mm)，outline 是单数。图号 KPINA0125EB。图上写 14.5 +0/-0.5、1.4、0.05 (without Al coating)、12.7 +0/-0.5、Photosensitive area、(with Al coating)、10 × 10、Photosensitive surface、White ceramic、(2×) ɸ0.8、(2×) ɸ0.45、Fe‧Ni‧Co alloy、0.3 max.、0.7、1.78、(10)、5.0、1.25。ɸ 是 U+0278。‧ 是 U+2027。注写 Note: Al thickness on photosensitive surface，下一行写 approx. 1 μm，μ 是 U+03BC。相关信息的项目符号是 ‧，‧ 是 U+2027。手册写 Precautions / Metal, ceramic, plastic package products。产品页写成 Precautions / Metal, Ceramic, Plastic products。手册写 Precautions / Unsealed products。手册相关信息地址写成 www.hamamatsu.com/sp/ssd/doc_en.html。手册写 Catalogs，下一行写 Selection guide / Si photodiodes 和 Technical note / X-ray detectors。末页写 Information described in this material is current as of December 2024.，December 后面没有逗号。最后一行写 Cat. No. KPIN1092E03 Dec. 2024 DN，E03 和 Dec 之间有一个空格。末页印 Solid State Division，地址写 Chuo-ku。记为约 2024 年 12 月。`;

const s14016Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s14016-01dt_kpin1089e.pdf";

const s14016Measure =
  "规格表没有类型，没有上升时间，没有噪声等效功率，也没有窗材料。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ. 写在温度后面，Photosensitivity: λ=λp，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=5 V，Cutoff frequency: V<sub>R</sub>=5 V, RL=50 Ω,-3 dB，Ω 是 U+03A9，Ω 后面是逗号，逗号后面没有空格，Terminal capacitance: V<sub>R</sub>=5 V, f=1 MHz，unless otherwise noted。1 和 M 之间有空格。";

const placeS14016 =
  "手册应用写 Optical switches。这一句对不上本站的应用标签，所以不放在应用下面。没有写 TOF，也没有写飞行时间。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s14016Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。表面贴装产品注意事项 Precautions / Surface mount type products 标 407 KB/PDF，文件名是 kxx-a12029-eng.pdf。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，文件名是 si_pd_kspd0001e.pdf。技术笔记写成 Technical note / Si photodiodes，标 2.8 MB/PDF，文件名是 si_pd_kspd9001e.pdf。";

const s14016SheetLead =
  `手册 ${s14016Sheet}。文件名是 s14016-01dt_kpin1089e.pdf。目录号 KPIN1089E02。pdf 信息里的 Title 是 Si PIN photodiode S14016-01DT。封面写 Si PIN photodiode，再写 S14016-01DT。副题是一行：Compact photosensor in a plastic package。正文写 The S14016-01DT is a Si PIN photodiode for visible to near infrared range. It is provided in a compact surface mount type plastic package.。特性没有连字符：Surface mount type, compact、Package size: 4 × 3 mm、Photosensitive area: 1.8 × 2.1 mm、High sensitivity: 0.7 A/W (λ=960 nm)。应用写 Optical switches。产品页没有应用栏。结构表感光面积写成 2.1 × 1.8 mm，× 是 U+00D7。产品页、索引和手册特性写成 1.8 × 2.1 mm。封装 Epoxy。产品页和索引显示写成 Glass epoxy。索引封装的值写成 Glass。反向电压 10 V，符号写成 VR max，条件 Ta=25 °C，° 是 U+00B0。工作温度 -40 to +85 °C，贮存温度 -40 to +100 °C，条件写 No dew condensation*1。焊接温度符号写成 Tsol，值写成 240 (twice)，单位 °C。注 *1 写成 *1: W，下一行 hen 前面是 U+0007。注 *2 写 Reflow soldering, JEDEC J-STD-020 MSL 4, see P.5。Note 写成 Note:，冒号后面是 U+0007，再写 Exceeding。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。光谱范围典型 320 to 1100 nm，最小和最大是横线。峰值 960 nm。光灵敏度条件 λ=λp，最小 0.6 A/W、典型 0.7 A/W。暗电流条件 VR=5 V，典型 0.1 nA、最大 10 nA。温度系数符号写成 TCID，条件 VR=5 V，典型 1.15 times/°C。截止频率符号写成 fc，条件分成两行：VR=5 V, RL=50 Ω，Ω 是 U+2126，下一行写 -3 dB，最小 5 MHz、典型 10 MHz。终端电容条件 VR=5 V, f=1 MHz，典型 12 pF、最大 24 pF。没有噪声等效功率。光谱图号 KPINB0414EA，条件 (Typ. Ta=25 °C)，图上写 QE=100%。暗电流图号 KPINB0415EA，条件 (Typ. Ta=25 °C)。终端电容图号 KPINB0416EA，条件 (Typ. Ta=25 °C)。暗电流温度图号 KPINB0384EB，条件写成 (Typ. Ta=25 °C, VR=5 V)。短路电流图号 KPINB0419EA，条件写成 (Typ. Ta=25 °C, 2856 K, VR=0 V)。外形图题写 Dimensional outline (unit: mm)，outline 是单数。图号 KPINA0120EA。图上感光面写成 2.1 × 1.8。图上写 (4 ×) 0.45、(4 ×) 0.35、3.2 ± 0.2、(including burr)、Photosensitive area、Photosensitive surface、4.2 ± 0.2、0.335、2.54、4.0*、1.0 ± 0.4、3.0*、5.0 ± 0.3、0.45 ± 0.3、2.8、2.4、0.15、0.1、ϕ1.8 depth 0.15 max.、2.9、Cathode (common)、Anode。ϕ 是 U+03D5，± 是 U+00B1。公差写 Tolerance unless otherwise noted: ±0.1, 2°。并写 Shaded area indicates burr.。芯片位置写成 Chip position accuracy with respect to package dimensions marked *，下一行写 X, Y≤±0.2, θ≤±2°，≤ 是 U+2264，θ 是 U+03B8。推荐焊盘图号 KPINC0029EA，图上写 1.2、0.7、4.6、2.54。包装图号 KPINC0030EA。包装写 2000 pcs/reel。回流焊图号 KPINB0417EA。末页没有 Related information。末页写 The content of this document is current as of March 2020.，March 后面没有逗号。最后一行写 Cat. No. KPIN1089E02 Mar. 2020 DN，E02 和 Mar 之间有一个空格。末页印 Solid State Division，地址写 Chuo-ku。记为约 2020 年 3 月。`;

const s14536Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s14536_series_etc_kpin1090e.pdf";

const s14536Page =
  "产品页没有写发布日期。导语写 Si PIN photodiode。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。X-rays. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。各条特性之间也是连字符，连字符前后都没有空格。Δ 是 U+0394。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Si detectors for high-energy particles。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S14536 series are large-area photodiodes specifically designed for the direct detection of high-energy charged particles and X-rays. These detectors are mounted on a PC board with an opening for the purpose of ΔE/E detection of charged particles and X-rays.。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。三条写 Large area、Low dark current、High voltage tolerance。产品页没有写应用栏。下载标 284 KB/PDF。主图 src 写成 k_s14536_pp_xx.jpg.thumb.252.252.jpg。alt 写 S14536 product photo。没有图注。锚点是 Notice、Specifications、Dimensional outline (unit: mm) 和 Related documents。Notice 正文写 The chip of this product is not sealed and is exposed. 下一行写 Parts such as electrodes on the chip are not protected by an enclosure or window and so require especially strict care during handling compared to ordinary products. 再下一行写 Before using this product, always read “Precautions / Unsealed products” described below.。引号是弯引号，“ 是 U+201C，” 是 U+201D。这段后面多一个 </p>。产品页没有相关产品。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。";

const s14536Spec =
  "规格表没有测量条件，没有封装，没有封装类别，没有冷却，没有反向电压，没有光谱范围，没有光灵敏度，没有上升时间，也没有噪声等效功率。感光面积这一行写成 Active area，48.1 × 48.1 mm，× 是 U+00D7，两边有空格。芯片厚度写成 Chip thickness。死层厚度写成 Dead layer thickness (Front side) 1.5 μm，Dead layer thickness (Rear side) 20 μm，μ 是 U+03BC。全耗尽电压写成 Full depletion voltage max.。暗电流写成 Dark current max.，单位 nA。截止频率表头写成 Cuttoff frequency，Cutoff 多了一个 t。终端电容写成 Terminal capacitance。";

const s14536Outline =
  "产品页没有光谱图，也没有暗电流图和频率特性图。外形图是 svg，data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KPINA0121.svg，没有 EB。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kpina0121.svg，时间戳 1787203489353。外形图没有 alt。两只产品页共用这一张外形图。";

const s14536Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。未密封产品注意事项 Precautions / Unsealed products 标 373 KB/PDF，文件名是 kxx-a12014-eng.pdf。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，文件名是 si_pd_kspd0001e.pdf。技术笔记写成 Technical note / Si detectors for high energy particles，标 611 KB/PDF，文件名是 high_energy_kspd9002e.pdf。技术笔记标题里的 high energy 没有连字符。";

const placeS14536 =
  "手册应用写 Heavy ions energy detection、X-ray detection、ΔE/E detection。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF，也没有写飞行时间。手册没有光谱响应图。产品页也没有光谱响应图。频率特性是一条相对输出曲线，不是按波段成像，所以不放在技术下面。";

const s14536SheetLead =
  `手册 ${s14536Sheet}。文件名是 s14536_series_etc_kpin1090e.pdf。目录号 KPIN1090E03。pdf 信息里的 Title 是 Si PIN photodiodes S14536/S14537 series。封面写 Si PIN photodiodes，再写 S14536/S14537 series。副题是一行：Si detectors for high-energy particles。正文写 The S14536/S14537 series are large-area photodiodes specifically designed for the direct detection of high-energy charged particles and X-rays. These detectors are mounted on a PC board with an opening for the purpose of ΔE/E detection of charged particles and X-rays.。Δ 是 U+0394。特性没有连字符：Large area、Low dark current、High voltage tolerance。应用写 Heavy ions energy detection、X-ray detection、ΔE/E detection。产品页没有应用栏。结构表头写 Structure / Absolute maximum ratings。这一前缀两只有效面积都是 48.1 × 48.1 mm，× 是 U+00D7。表面取向写成 Surface orientation，值是 (100)，两只和 S14537 共用这一格。死层厚度正面 1.5 μm、背面 20 μm，μ 是 U+03BC，注 *1 写 Estimated value。功耗 Pd 100 mW，五只共用。工作温度 0 to +60 °C，贮存温度 0 to +80 °C，° 是 U+00B0，条件写 No dew condensation*2。注 *2 写成 *2: N，下一行 o dew 前面是 U+0007。Note 写成 Note:，冒号后面是 U+0007，再写 Exceeding。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。温度系数符号写成 TCID，条件 *3，表里只写 1.12，没有写单位，五只共用这一格。注 *3 写 VR=VD。没有光谱范围，没有光灵敏度，没有上升时间，也没有噪声等效功率。手册没有光谱响应图。暗电流图号 KPINB0420EB，条件 (Typ. Ta=25 °C)。终端电容图号 KPINB0421EB，条件 (Typ. Ta=25 °C)。频率特性图号 KPINB0422EB，条件写成 (Typ. Ta=25 °C, λ=830 nm, VR=VD, RL=50 Ω)，λ 是 U+03BB，Ω 是 U+03A9。频率图上有一条曲线标成 S15437-150*4。注 *4 写 λ=405 nm。外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。这一前缀图号 KPINA0121EB。图上写 Cathode、Anode、56、11、4、61、2、0.5 max.、3 max.、A、1.6、(4 ×) 2.75、(4 ×) 2.55、(4 ×) Hole ɸ2.3、(8 ×) Hole ɸ0.8、Active area、48.1 × 48.1、Si chip、Hole □45、PWB、Wire protection resin。ɸ 是 U+0278。□ 是 U+25A1。文本层把 □ 抽成 U+001F。公差写 Tolerance unless otherwise noted: ±0.2，± 是 U+00B1。推荐焊接写 Iron tip temperature: 350 ± 10 °C、Soldering time: 5 ± 1 s、Soldering iron output: 70 W、Number of times: 1。焊接注写成 Note:，冒号后面是 U+0007，再写 When。手册写 For other precautions, see “3. Soldering” in “Unsealed product/Precautions”。相关信息的项目符号是 ∙，∙ 是 U+2219。手册写 Precautions，下一行写 Disclaimer 和 Unsealed products。手册相关信息地址写成 www.hamamatsu.com/sp/ssd/doc_en.html。末页写 Information described in this material is current as of August 2026.，August 后面没有逗号。最后一行写 Cat. No. KPIN1090E03 Aug. 2026 DN，E03 和 Aug 之间有一个空格。末页印 HAMAMATSU PHOTONICS K.K.，没有写 Solid State Division，也没有写地址。S14537-150、S14537-320 和 S14537-500 是第 165 行到第 167 行，前缀不同，不放进这一页。记为约 2026 年 8 月。`;

const s14537Page =
  "产品页没有写发布日期。导语写 Si PIN photodiode。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。X-rays. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。各条特性之间也是连字符，连字符前后都没有空格。Δ 是 U+0394。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Si detectors for high-energy particles。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S14537 series are large-area photodiodes specifically designed for the direct detection of high-energy charged particles and X-rays. These detectors are mounted on a PC board with an opening for the purpose of ΔE/E detection of charged particles and X-rays.。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。三条写 Large area、Low dark current、High voltage tolerance。产品页没有写应用栏。下载标 284 KB/PDF。主图 src 写成 k_s14537_pp_xx.jpg.thumb.252.252.jpg。alt 写 S14537 product photo。没有图注。锚点是 Notice、Specifications、Dimensional outline (unit: mm) 和 Related documents。Notice 正文写 The chip of this product is not sealed and is exposed. 下一行写 Parts such as electrodes on the chip are not protected by an enclosure or window and so require especially strict care during handling compared to ordinary products. 再下一行写 Before using this product, always read “Precautions / Unsealed products” described below.。引号是弯引号，“ 是 U+201C，” 是 U+201D。这段后面多一个 </p>。产品页没有相关产品。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。";

const s14537Spec =
  "规格表没有测量条件，没有封装，没有封装类别，没有冷却，没有反向电压，没有光谱范围，没有光灵敏度，没有上升时间，也没有噪声等效功率。感光面积这一行写成 Active area，28.1 × 28.1 mm，× 是 U+00D7，两边有空格。芯片厚度写成 Chip thickness。死层厚度写成 Dead layer thickness (Front side) 1.5 μm，Dead layer thickness (Rear side) 20 μm，μ 是 U+03BC。全耗尽电压写成 Full depletion voltage max.。暗电流写成 Dark current max.，单位 nA。截止频率表头写成 Cuttoff frequency，Cutoff 多了一个 t。终端电容写成 Terminal capacitance。";

const s14537Outline =
  "产品页没有光谱图，也没有暗电流图和频率特性图。外形图是 svg，data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KPINA0122.svg，没有 EC。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kpina0122.svg，时间戳 1787203489642。外形图没有 alt。三只产品页共用这一张外形图。";

const s14537SheetLead =
  `手册 ${s14536Sheet}。文件名是 s14536_series_etc_kpin1090e.pdf。目录号 KPIN1090E03。pdf 信息里的 Title 是 Si PIN photodiodes S14536/S14537 series。封面写 Si PIN photodiodes，再写 S14536/S14537 series。副题是一行：Si detectors for high-energy particles。正文写 The S14536/S14537 series are large-area photodiodes specifically designed for the direct detection of high-energy charged particles and X-rays. These detectors are mounted on a PC board with an opening for the purpose of ΔE/E detection of charged particles and X-rays.。Δ 是 U+0394。特性没有连字符：Large area、Low dark current、High voltage tolerance。应用写 Heavy ions energy detection、X-ray detection、ΔE/E detection。产品页没有应用栏。结构表头写 Structure / Absolute maximum ratings。这一前缀三只有效面积都是 28.1 × 28.1 mm，× 是 U+00D7。表面取向写成 Surface orientation，值是 (100)，三只和 S14536 共用这一格。死层厚度正面 1.5 μm、背面 20 μm，μ 是 U+03BC，注 *1 写 Estimated value。功耗 Pd 100 mW，五只共用。工作温度 0 to +60 °C，贮存温度 0 to +80 °C，° 是 U+00B0，条件写 No dew condensation*2。注 *2 写成 *2: N，下一行 o dew 前面是 U+0007。Note 写成 Note:，冒号后面是 U+0007，再写 Exceeding。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。温度系数符号写成 TCID，条件 *3，表里只写 1.12，没有写单位，五只共用这一格。注 *3 写 VR=VD。没有光谱范围，没有光灵敏度，没有上升时间，也没有噪声等效功率。手册没有光谱响应图。暗电流图号 KPINB0420EB，条件 (Typ. Ta=25 °C)。终端电容图号 KPINB0421EB，条件 (Typ. Ta=25 °C)。频率特性图号 KPINB0422EB，条件写成 (Typ. Ta=25 °C, λ=830 nm, VR=VD, RL=50 Ω)，λ 是 U+03BB，Ω 是 U+03A9。频率图上有一条曲线标成 S15437-150*4。注 *4 写 λ=405 nm。外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。这一前缀图号 KPINA0122EC。图上写 44、40、0.5 max.、Active area、28.1 × 28.1、Cathode、Anode、10、3 max.、A、1.6、(4 ×) 3、Cathode (4 ×) 3、(4 ×) Hole ɸ2.3、(10 ×) 2、(10 ×) Hole ɸ0.8、Si chip、Hole □27、PWB、Wire protection resin。ɸ 是 U+0278。□ 是 U+25A1。文本层把 □ 抽成 U+001F。公差写 Tolerance unless otherwise noted: ±0.2，± 是 U+00B1。推荐焊接写 Iron tip temperature: 350 ± 10 °C、Soldering time: 5 ± 1 s、Soldering iron output: 70 W、Number of times: 1。焊接注写成 Note:，冒号后面是 U+0007，再写 When。手册写 For other precautions, see “3. Soldering” in “Unsealed product/Precautions”。相关信息的项目符号是 ∙，∙ 是 U+2219。手册写 Precautions，下一行写 Disclaimer 和 Unsealed products。手册相关信息地址写成 www.hamamatsu.com/sp/ssd/doc_en.html。末页写 Information described in this material is current as of August 2026.，August 后面没有逗号。最后一行写 Cat. No. KPIN1090E03 Aug. 2026 DN，E03 和 Aug 之间有一个空格。末页印 HAMAMATSU PHOTONICS K.K.，没有写 Solid State Division，也没有写地址。S14536-320 和 S14536-500 已经单独成页，前缀不同，不放进这一页。记为约 2026 年 8 月。`;

const s14605Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s14605_kpin1091e.pdf";

const s14605Measure =
  "规格表没有类型，没有光谱范围，没有光灵敏度，没有上升时间，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Dark current: V<sub>R</sub>=100 mV，Terminal capacitance: V<sub>R</sub>=100 V, f=10 kHz，unless otherwise noted。暗电流条件写成 100 mV。手册暗电流条件写成 VR=100 V。测量条件没有写截止频率。";

const placeS14605 =
  "手册应用写 Direct X-ray detection、Radiation detection，下一行写 (α rays, β rays, charged particles, etc.)。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF，也没有写飞行时间。产品页图题写 Photosensitivity vs. X-ray energy，是一条对 X 射线能量的灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s14605Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。金属、陶瓷和塑料产品注意事项 Precautions / Metal, Ceramic, Plastic products 标 290 KB/PDF，文件名是 kxx-a12028-eng.pdf。未密封产品注意事项 Precautions / Unsealed products 标 373 KB/PDF，文件名是 kxx-a12014-eng.pdf。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，文件名是 si_pd_kspd0001e.pdf。技术笔记写成 Technical note / Si photodiodes，标 2.8 MB/PDF，文件名是 si_pd_kspd9001e.pdf。";

const s14605SheetLead =
  `手册 ${s14605Sheet}。文件名是 s14605_kpin1091e.pdf。目录号 KPIN1091E02。pdf 信息里的 Title 是 Si PIN photodiode S14605。封面写 Si PIN photodiode，再写 S14605。副题分成两行：Large-area Si PIN photodiode for direct，下一行写 radiation detection。正文写 The S14605 is an unsealed type large-area Si PIN photodiode for direct radiation detection. It can detect high-energy radiation with high efficiency.。特性没有连字符：High quantum efficiency、High energy resolution、Low capacitance。应用写 Direct X-ray detection、Radiation detection，下一行写 (α rays, β rays, charged particles, etc.)。α 是 U+03B1，β 是 U+03B2。Radiation 的 R 被拆开，文本层先印出 adiation，R 在下一处，R 前面是 U+0007。产品页没有应用栏。结构表感光面积 9 × 9 mm，× 是 U+00D7，两边没有空格。耗尽层厚度 0.5 mm。封装 Ceramic。窗材料 None。产品页和索引感光面积写成 9.0 × 9.0 mm。反向电压 150 V，符号写成 VR，没有写 max。工作温度 -20 to +60 °C，贮存温度 -20 to +80 °C，° 是 U+00B0，条件写 No dew condensation*1。注 *1 写成 *1: W，下一行 hen 前面是 U+0007。Note 写成 Note:，冒号后面是 U+0007，再写 Exceeding。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。X 射线能量最大 50 keV，最小和典型是横线。暗电流条件 VR=100 V，典型 8 nA、最大 30 nA。温度系数符号写成 TCID，条件 VR=100 V，典型 1.12 times/°C。文本层把 TCID 抽成 ICID。截止频率符号写成 fc，条件分成两行：VR=100 V, RL=50 Ω，Ω 是 U+2126，下一行写 λ=780 nm, -3 dB，λ 是 U+03BB，典型 20 MHz。终端电容条件 VR=100 V, f=10 kHz，典型 25 pF、最大 40 pF。没有噪声等效功率。灵敏度图号 KPINB0436EA，条件 (Ta=25 °C)，没有写 Typ.。图上写 S14605 (depletion layer thickness: 500 μm) 和 S3590-09 (depletion layer thickness: 300 μm)，μ 是 U+00B5。暗电流图号 KPINB0434EA，条件 (Typ. Ta=25 °C)。终端电容图号 KPINB0435EA，条件写成 (Typ. Ta=25 °C, f=10 kHz)。外形图题写 Dimensional outline (unit: mm)，outline 是单数。图号 KPINA0124EA。图上写 14.5 +0/-0.5、1.9、12.7 +0/-0.5、Photosensitive area、9 × 9、Photosensitive surface、0.5、White ceramic、ɸ0.45 Lead、1.78 ± 0.2、10、1.25、5.0 ± 0.2、①、②。ɸ 是 U+0278。± 是 U+00B1。相关信息的项目符号是 ‧，‧ 是 U+2027。手册写 Precautions / Metal, ceramic, plastic package products。产品页写成 Precautions / Metal, Ceramic, Plastic products。手册写 Precautions / Unsealed products。手册相关信息地址写成 www.hamamatsu.com/sp/ssd/doc_en.html。手册写 Technical information，下一行写 Si photodiode / Technical note。末页写 Information described in this material is current as of March 2022.，March 后面没有逗号。最后一行写 Cat. No. KPIN1091E02 Mar. 2022 DN，E02 和 Mar 之间有一个空格。末页印 Solid State Division，地址写 Higashi-ku。记为约 2022 年 3 月。`;

const s15137Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s15137_kpin1093e.pdf";

const s15137Measure =
  "规格表没有类型，没有截止频率，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，Typ.，℃ 是 U+2103，Photosensitivity: λ=1060 nm，Dark current: V<sub>R</sub>=100 V，Rise time: V<sub>R</sub>=100 V, R<sub>L</sub>=50 Ω, λ=1060 nm, 10 ～ 90%，Terminal capacitance: V<sub>R</sub>=100 V, f=10 kHz，unless otherwise noted。λ 是 U+03BB。Ω 是 U+03A9。～ 是 U+FF5E。手册光灵敏度条件写成 λ=1.06 µm，µ 是 U+00B5。手册上升时间条件写成 λ=1.06 µm, 10 to 90%。";

const placeS15137 =
  "手册应用写 Fiber laser detection、YAG laser detection、Analytical instrument, etc.。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF，也没有写飞行时间。产品页图题写 Spectral response，是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s15137Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。金属、陶瓷和塑料产品注意事项 Precautions / Metal, Ceramic, Plastic products 标 290 KB/PDF，文件名是 kxx-a12028-eng.pdf。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，文件名是 si_pd_kspd0001e.pdf。技术笔记写成 Technical note / Si photodiodes，标 2.8 MB/PDF，文件名是 si_pd_kspd9001e.pdf。";

const s15137SheetLead =
  `手册 ${s15137Sheet}。文件名是 s15137_kpin1093e.pdf。目录号 KPIN1093E03。pdf 信息里的 Title 是 Si PIN photodiode S15137。封面写 Si PIN photodiode，再写 S15137。副题分成两行：Si PIN photodiode for visible to infrared，下一行写 photometry。正文写 The S15137 is a Si PIN photodiode developed for YAG lasers (1.06 µm). The photosensitivity at 1.06 μm is 0.57 A/W (typ.), which is about 1.5 times higher than that of previous products. The PIN structure allows high-speed response and low capacitance. The photosensitive area is as large as ϕ5 mm, making optical axis alignment easier.。第一处 µm 的 µ 是 U+00B5，第二处 μm 的 μ 是 U+03BC。ϕ 是 U+03D5。产品页正文两处都写成 µm，并把 ϕ 写成 φ，φ 是 U+03C6。特性没有连字符：High sensitivity in infrared region: 0.57 A/W (λ=1.06 µm)、High-speed response: tr=12.5 ns (VR=100 V)、Low capacitance: Ct=10 pF (VR=100 V)、Large photosensitive area: ϕ5 mm、High reliability: TO-8 metal package。λ 是 U+03BB。应用写 Fiber laser detection、YAG laser detection、Analytical instrument, etc.。产品页没有应用栏。结构表感光面积 ϕ5.0 mm。封装 TO-8。窗材料 Borosilicate glass。产品页封装写 Metal，封装类别写 TO-8。反向电压 150 V，符号写成 VR，没有写 max。工作温度 -40 to +100 °C，贮存温度 -55 to +125 °C，° 是 U+00B0，条件写 No dew condensation*1。注 *1 写成 *1: W，下一行 hen 前面是 U+0007。Note 写成 Note:，冒号后面是 U+0007，再写 Exceeding。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。光谱范围典型 360 to 1120 nm，符号写成 λ。峰值典型 1000 nm，符号写成 λp。光灵敏度条件 λ=1.06 µm，最小 0.51 A/W、典型 0.57 A/W。短路电流条件 2856 K, 100 lx，最小 17 µA、典型 22 µA。暗电流条件 VR=100 V，典型 1 nA、最大 10 nA。温度系数符号写成 ∆TID，∆ 是 U+2206，典型 1.15 times/°C。上升时间符号写成 tr，条件分成两行：VR=100 V, RL=50 Ω，Ω 是 U+2126，下一行写 λ=1.06 µm, 10 to 90%，典型 12.5 ns。终端电容条件 VR=100 V, f=10 kHz，典型 10 pF。没有截止频率，也没有噪声等效功率。光谱图号 KPINB0443EB，条件 (Typ. Ta=25 °C)，曲线标 S15137 和 Previous product。温度特性图号 KPINB0444EA，条件只写 (Typ.)，没有写 Ta=25 °C。暗电流图号 KPINB0281EA，条件 (Typ. Ta=25 °C)。终端电容图号 KPINB0282EA，条件 (Typ. Ta=25 °C)。第 2 页文本层把 Dark 的 D 拆掉，印成 k current vs. reverse。响应波形图号 KPINB0280ED，条件写成 [Typ. Ta=25 °C, λ=1.06 µm (YAG laser), VR=100 V, RL=50 Ω]，这里的 Ω 是 U+03A9。图上写 12.5 ns。外形图题写 Dimensional outline (unit: mm)，outline 是单数。图号 KPINA0092EB。图上写 ϕ13.9 ± 0.2、ϕ12.35 ± 0.1、ϕ10.5 ± 0.1、Photosensitive area、ϕ5.0、Photosensitive surface、5.0 ± 0.2、0.5 max. (2.8)、(15)、ϕ0.45 Lead、ϕ7.5 ± 0.2、Index mark、ϕ1.4、ϕ1.0 max.、Case、Chip position accuracy with respect to the cap center、X, Y≤±0.4。± 是 U+00B1。≤ 是 U+2264。推荐焊接的项目符号是 ∙，∙ 是 U+2219。手册写 Solder temperature: 260 °C max. (10 s or less, once)。焊接注写成 Note: When，这里没有 U+0007。相关信息的项目符号也是 ∙。手册写 Precautions，下一行写 Notice，再下一行写 Metal, ceramic, plastic package products。产品页写成 Precautions / Metal, Ceramic, Plastic products。手册相关信息地址写成 www.hamamatsu.com/sp/ssd/doc_en.html。手册写 Technical note，下一行写 Si photodiodes。末页写 Information described in this material is current as of February 2023.，February 后面没有逗号。最后一行写 Cat. No. KPIN1093E03 Feb. 2023 DN，E03 和 Feb 之间有一个空格。末页印 Solid State Division，地址写 Higashi-ku。记为约 2023 年 2 月。`;

const s15193PageUrl =
  "https://www.hamamatsu.com/us/en/product/optical-sensors/distance-position-sensor/lidar-sensor/si-photodiode-for-lidar/S15193.html";

const s15193Measure =
  "规格表没有类型，没有上升时间，没有封装类别，也没有窗材料。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ. 写在温度后面，Photosensitivity: λ=λp，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=10 V，Cutoff frequency: V<sub>R</sub>=10 V, R<sub>L</sub>=50 Ω，Ω 是 U+03A9，Ω 后面是逗号，逗号后面没有空格，再写 -3 dB，Terminal capacitance: λ=830 nm V<sub>R</sub>=10 V, f=10 MHz，λ=830 nm 和 VR 之间没有逗号，unless otherwise noted。截止频率条件没有写 λ=830 nm。10 和 M 之间有空格。";

const placeS15193 =
  "手册应用写 Distance measurement laser monitor、Light monitor (from visible to near infrared region)。产品页 keywords 写 Si photodiodes for LiDAR。LiDAR 索引说明写 Standard products are automotive-grade, meeting the reliability requirements for high temperature environments，并写 unique automotive LiDAR market requirements。所以放在汽车下面。没有写 TOF，也没有写飞行时间。这是单点探测器，没有深度图。光谱响应是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s15193SheetLead =
  `手册 ${s13773Sheet}。文件名是 s13773_s15193_kpin1088e.pdf。目录号 KPIN1088E05。pdf 信息里的 Title 是 Si PIN photodiodes S13773, S15193。封面写 Si PIN photodiode，再写 S13773 和 S15193。副题是一行：Surface mount type, high-speed Si photodiodes，photodiodes 是复数。产品页和索引二级标题写成 Si photodiode，是单数。正文写 The S13773 and S15193 are Si PIN photodiodes with sensitivities in the visible to near infrared range and are compatible with lead-free solder reflow. The S13773 features high-speed response while the S15193 features improved near infrared sensitivity. They are suitable for distance measurement laser monitoring.。特性没有连字符：High-speed response: 500 MHz (VR=10 V)、High sensitivity in the near IR region: 0.64 A/W，下一行写 (S15193, λ=920 nm)、Surface mount type、High reliability (wide temperature range)、Compatible with lead-free solder reflow。第二条行首的 H 被拆开，文本层先印出 igh，H 在下一处。应用写 Distance measurement laser monitor、Light monitor (from visible to near infrared region)。产品页没有应用栏。结构表感光面积写成 ɸ0.8 mm，ɸ 是 U+0278。产品页和索引写成 φ0.8 mm，φ 是 U+03C6。封装 Glass epoxy。窗材料 Silicone resin。反向电压 20 V，符号写成 VR max。工作温度 -40 to +100 °C，贮存温度 -40 to +100 °C，° 是 U+00B0，条件写 No dew condensation*1。焊接条件写成 JEDEC J-STD-033C MSL 2a，值写成 Peak temperature: 260 °C, 3 times*2。星号注写成 *1: W，下一行 hen 前面是 U+0007。注 *2 写 See P.5. JEDEC J-STD-020 MSL 2a。Note 写成 Note:，冒号后面是 U+0007，再写 Exceeding。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。这一列标题写成 NEW S15193。光谱范围典型 380 to 1000 nm，最小和最大是横线，两只共用。峰值典型 920 nm。光灵敏度条件 λ=λp，最小 0.6 A/W、典型 0.64 A/W。暗电流条件 VR=10 V，典型 10 pA、最大 500 pA，两只共用。暗电流温度系数符号写成 ΔTID，Δ 是 U+0394，典型 1.15 times/°C，两只共用。截止频率条件分成两行：λ=830 nm, VR=10 V，下一行写 RL=50 Ω, -3 dB，Ω 是 U+03A9，典型 100 MHz。终端电容条件 VR=10 V, f=10 kHz，典型 2 pF、最大 3 pF。噪声等效功率条件 VR=10 V, λ=λp，典型写成 9.2 × 10-15，最大写成 6.9 × 10-14，× 两边有空格，指数没有写成上标。单位写成 W/Hz1/2，1/2 没有写成上标。光谱图号 KPINB0406EC，条件 (Typ. Ta=25 °C)，图上写 QE=100%，曲线标 S15193 和 S13773。温度特性图号 KPINB0407EC，条件只写 (Typ.)。S13773 线性图条件写成 (Ta=25 °C, λ=830 nm, VR=0 V, RL=50 Ω)，没有写 Typ.，图号 KPINB0408EA。这一只线性图条件写成 (Typ. Ta=25 °C, λ=785nm, VR=0 V, RL=0 Ω)，785 和 nm 之间没有空格，图号 KPINB0432EA。频率特性图号 KPINB0409EB，条件写成 (Typ. Ta=25 °C, λ=830 nm, VR=10 V, RL=50 Ω)。截止频率对反向电压图号 KPINB0410EC，条件写成 (Typ. Ta=25 °C, λ=830 nm, RL=50 Ω)，Ω 是 U+2126。暗电流图号 KPINB0411EC，条件 (Typ. Ta=25 °C)。终端电容图号 KPINB0412EA，条件写成 (Typ. Ta=25 °C, f=1 MHz)。指向性图号 KPINB0413EA，条件写成 (Typ. light source: tungsten lamp)。外形图题写 Dimensional outline (unit: mm)，outline 是单数。图号 KPINA0119EB。图上感光面写成 ɸ0.8，ɸ 是 U+0278。图上写 Photosensitive area、3.1、Side A、Photosensitive surface、(0.35)、1.8、(0.65)、Side B、(1.3 × 1.3)、1.2、1.5、1.2、1.6、0.31、1.0、(0.29)、Anode、Index、0.6、0.85、0.85、0.6、0.70、1.4。× 是 U+00D7。公差写 Tolerance: ±0.2 unless otherwise noted，± 是 U+00B1。并写 Values in parentheses indicate reference values.、* Side of the element、* There is exposed wiring on side A and side B.。推荐焊盘图题写 Recommended land pattern。包装图号 KPINC0027EA。回流焊图号 KMPDB0405EB。包装写 1000 pcs/reel。相关产品写 Metal package S5972 和 Bare chip type S5972-04。S5972 已经单独成页。相关信息的项目符号是 ∙，∙ 是 U+2219。∙ 后面是 U+0007。手册写 Surface mount type products，前面没有 Precautions /。产品页写成 Precautions / Surface mount type products。手册写 Technical information，下一行写 Si photodiodes / Application circuit examples。产品页写 Selection guide 和 Technical note。末页写 The content of this document is current as of November 2019.，November 后面没有逗号。最后一行写 Cat. No. KPIN1088E05 Nov. 2019 DN，E05 和 Nov 之间有一个空格。末页印 Solid State Division，地址写 Higashi-ku。S13773 已经单独成页，前缀不同，不放进这一页。记为约 2019 年 11 月。`;

const s15289Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s15289-33_kspd1090e.pdf";

const s15289Measure =
  "规格表没有类型，没有截止频率，也没有窗材料。表头 Package category 的 c 是小写，这一行印了两次，两次都写 Unsealed。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Photosensitivity: λ=1000 nm，Dark current: V<sub>R</sub>=10 mV，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kH，Noise equivalent power: V<sub>R</sub>=0 V, λ=λp，unless otherwise noted。λ 是 U+03BB。终端电容频率写成 10 kH，少了 z。手册光灵敏度条件写成 λ=λp。测量条件没有写上升时间。";

const placeS15289 =
  "手册应用写 Light level monitor for UV light source、Analytical instruments、Optical measurement equipment。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF，也没有写飞行时间。产品页图题写 Spectral response，是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s15289Docs =
  "相关文档里未密封产品注意事项 Precautions / Unsealed products 标 373 KB/PDF，文件名是 kxx-a12014-eng.pdf，这一条印了两次。免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，文件名是 si_pd_kspd0001e.pdf。技术笔记写成 Technical note / Si photodiodes，标 2.8 MB/PDF，文件名是 si_pd_kspd9001e.pdf。";

const s15289SheetLead =
  `手册 ${s15289Sheet}。文件名是 s15289-33_kspd1090e.pdf。目录号 KSPD1090E05。pdf 信息里的 Title 是 Si photodiodes S15289-33，photodiodes 是复数。封面写 Si photodiode，再写 S15289-33。副题分成两行：High UV resistant and back-illuminated，下一行写 Si photodiode with CSP structure。正文写 The S15289-33 is a back-illuminated type Si photodiode that has achieved high reliability for monitoring ultraviolet light. It exhibits low sensitivity deterioration under UV light irradiation and is suitable for applications such as monitoring intense UV light sources. It is designed with minimal dead space around the product. This makes it possible to arrange multiple products side by side.。特性没有连字符：High sensitivity in UV region: QE=75% (λ=200 nm)、High reliability in UV light irradiation、Compatible with lead-free solder reflow。λ 是 U+03BB。应用写 Light level monitor for UV light source、Analytical instruments、Optical measurement equipment。产品页没有应用栏。结构表封装尺寸 3×3 mm，× 两边没有空格，× 是 U+00D7。芯片尺寸 2.8 × 2.8 mm，× 两边有空格。感光面积 2.5 × 2.5 mm。封装 Glass epoxy。窗材料 None。反向电压 10 V，符号写成 VR，没有写 max。工作温度 -20 to +60 °C，贮存温度 -20 to +80 °C，° 是 U+00B0，条件写 No dew condensation*1。焊接温度 240 (3 times)*2。注 *1 写成 *1: W，下一行 hen 前面是 U+0007。注 *2 写 Reflow soldering, JEDEC J-STD-020 MSL 5a, see P.4。Note 写成 Note: E，下一行 xceeding 前面是 U+0007。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。光谱范围典型 190 to 1100 nm。峰值典型 1000 nm。光灵敏度条件 λ=λp，典型 0.54 A/W，最小和最大是横线。λ=200 nm，最小 0.1 A/W、典型 0.12 A/W。短路电流条件 2856 K, 100 lx，最小 3.0 µA、典型 4.4 µA，µ 是 U+00B5。暗电流条件 VR=10 mV，典型 10 pA、最大 300 pA。温度系数符号写成 ∆TID，∆ 是 U+2206，条件 VR=10 mV，典型 1.15 times/°C。上升时间条件分成两行：VR=0 V, RL=1 kΩ，Ω 是 U+2126，下一行写 λ=409 nm, 10 to 90%，典型 30 µs。终端电容条件 VR=0 V, f=10 kHz，典型 70 pF、最大 100 pF。分流电阻条件 VR=10 mV，最小 0.033 GΩ、典型 1 GΩ。噪声等效功率条件 VR=0 V, λ=λp，典型写成 7.6 × 10-15，× 两边有空格，指数没有写成上标。单位写成 W/Hz1/2，1/2 没有写成上标。光谱图号 KSPDB0394EA，条件 (Typ. Ta=25 °C)，图上写 QE=100%。紫外照射后灵敏度变化图号 KSPDB0395EA，条件写成 (Typ. Ta=25 °C, D2 lamp: 30 W, irradiation distance: approx. 70 mm, irradiation time: 1000 h)，曲线标 S15289-33 和 Previous product。第 2 页图题 Changes 前面是 U+0007。温度特性图号 KSPDB0396EA，条件只写 (Typ.)。第 2 页文本层把 Sensitivity 的 Se 拆掉，印成 nsitivity temperature characteristics。暗电流图号 KSPDB0397EA，条件 (Typ. Ta=25 °C)。终端电容图号 KSPDB0398EA，条件写成 (Typ. Ta=25 °C, f=10 kHz)。灵敏度均匀性图号 KSPDB0399EA，条件写成 (Typ. Ta=25 °C, λ=405 nm, light spot size=ɸ20 µm, VR=0 V)，ɸ 是 U+0278，µ 是 U+00B5。外形图题写 Dimensional outline (unit: mm)，outline 是单数。图号 KSPDA0222EA。图上写 3.0 ± 0.1、(2.8)、(0.42)、0.5 ± 0.15、2.2、0.1、Photosensitive surface、PWB、Photosensitive area、2.5 × 2.5、0.32、(0.1)、Cathode、Anode。± 是 U+00B1。公差写 Tolerance unless otherwise noted: ±0.15。推荐焊盘图号 KSPDC0091EA，图上写 2.2、1.1、(8 ×) 0.6。回流焊图号 KSPDB0400EA。手册写 Peak temperature 240 °C max.。紫外注意事项标题写 Precautions against UV light exposure。项目符号是 ⸱，⸱ 是 U+2E31。第一条写成 ⸱W，下一行 hen 前面是 U+0007。文中 product's 的 ’ 是 U+2019。另外两条 ⸱ 后面是 U+0007。相关信息的项目符号也是 ⸱。手册写 Precautions，下一行写 Disclaimer 和 Unsealed products。手册相关信息地址写成 www.hamamatsu.com/sp/ssd/doc_en.html。手册写 Technical information，下一行写 Si photodiodes / Technical note。末页写 Information described in this material is current as of March 2022.，March 后面没有逗号。最后一行写 Cat. No. KSPD1090E05 Mar. 2022 DN，E05 和 Mar 之间有一个空格。末页印 Solid State Division，地址写 Higashi-ku。记为约 2022 年 3 月。`;

const s16008Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s16008_series_kspd1091e.pdf";

const s16008Page =
  "产品页没有写发布日期。导语写 Si photodiode。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。series. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。各条特性之间也是连字符，连字符前后都没有空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Si photodiode for visible to near infrared region。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S16008 series is a surface mount type Si photodiode with high sensitivity in the visible to near infrared region. This provides higher sensitivity than the previous S2387 series.。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。四条写 High sensitivity in visible to near infrared region、Low dark current、Superior linearity、Compatible with lead-free solder reflow。产品页没有写应用栏。下载标 570 KB/PDF。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents，没有 Notice。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。";

const s16008Spec =
  "规格表没有类型，没有反向电压，没有截止频率，也没有窗材料。封装 Glass epoxy。封装类别 Surface mount type。冷却 Non-cooled。光谱范围 380 to 1100 nm。峰值 960 nm。光灵敏度典型 0.64 A/W。";

const s16008Measure =
  "表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ. 写在温度后面，Photosensitivity: λ=λp，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=10 mV，Rise time: V<sub>R</sub>=0 V, R<sub>L</sub>=1 kΩ，Ω 是 U+03A9，再写 10 to 90%，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，Noise equivalent power: V<sub>R</sub>=0 V, λ=λp，unless otherwise noted。手册终端电容条件写成 f=1 MHz。";

const s16008Graph =
  "光谱图是 svg，data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_15_new_Product_graph_svg/kspdb0407eb,0.svg，文件名是小写，后面有逗号和 0。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成 kspdb0407eb%2C0.svg，时间戳 1635494746828。光谱图没有 alt。";

const s16008Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。表面贴装注意事项 Precautions / Surface mount type products 标 407 KB/PDF，文件名是 kxx-a12029-eng.pdf。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，文件名是 si_pd_kspd0001e.pdf。技术笔记写成 Technical note / Si photodiodes，标 2.8 MB/PDF，文件名是 si_pd_kspd9001e.pdf。";

const placeS16008 =
  "手册应用写 Analytical instruments、Optical measurement equipment、PCR testing equipment。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF，也没有写飞行时间。产品页图题写 Spectral response，是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s16008SheetLead =
  `手册 ${s16008Sheet}。文件名是 s16008_series_kspd1091e.pdf。目录号 KSPD1091E09。pdf 信息里的 Title 是 Si photodiodes S16008 series。封面写 Si photodiodes，再写 S16008 series。副题是一行：Si photodiodes for visible to near infrared region，photodiodes 是复数。产品页和索引二级标题写成 Si photodiode，是单数。正文写 The S16008 series is a surface mount type Si photodiode with high sensitivity in the visible to near infrared region. This provides higher sensitivity than the previous S2387 series.。特性没有连字符：High sensitivity in visible to near infrared region、Low dark current、Superior linearity、Compatible with lead-free solder reflow。应用写 Analytical instruments、Optical measurement equipment、PCR testing equipment。产品页没有应用栏。结构表感光面积依次是 2.4 × 2.4、5.8 × 5.8、10 × 10 mm，× 是 U+00D7。封装 Glass epoxy。窗材料 Silicone resin。窗材料折射率 1.54。反向电压 30 V，符号写成 VR。工作温度 -40 to +100 °C，贮存温度 -40 to +100 °C，° 是 U+00B0，条件写 Topr*1 和 Tstg*1。焊接温度 260 (3 times)*2。注 *1 写成 *1: N，下一行 o 前面是 U+0007。注 *2 写成 *2: S，下一行 ee 前面是 U+0007，再写 reflow soldering conditions (P.9).，并写 S16008-33: JEDEC J-STD-020 MSL 2a, S16008-66: JEDEC J-STD-020 MSL 3, S16008-1010: JEDEC J-STD-020 MSL 4。Note 写成 Note: E，下一行 xceeding 前面是 U+0007。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。光谱范围 380 to 1100 nm，峰值 960 nm，光灵敏度 640 mA/W，温度系数 1.12 times/°C，这四项印在三只中间。光灵敏度条件 λ=λp。暗电流条件 VR=10 mV。温度系数符号写成 ∆TID，∆ 是 U+2206。上升时间条件 VR=0 V, RL=1 kΩ，Ω 是 U+2126，并写 10 to 90%，单位 µs，µ 是 U+00B5。终端电容条件 VR=0 V, f=1 MHz，单位 nF。噪声等效功率条件 VR=0 V, λ=λp，单位写成 W/Hz1/2，1/2 没有写成上标。分流电阻条件 VR=10 mV，单位 GΩ。光谱图号 KSPDB0407EB，条件 (Typ. Ta=25 °C)，图上写 QE=100%。温度特性图号 KSPDB0415EA，条件只写 (Typ.)。暗电流图号 KSPDB0408EC，条件写成 (Typ. Ta=25 ˚C)，这里的 ˚ 是 U+02DA。终端电容图号 KSPDB0409EC，条件 (Typ. Ta=25 °C)。第 3 页页眉把 Dimensional 拆开，先写 S16008，再写 nsional outline series。外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。产品页锚点写成 Dimensional outline，是单数。S16008-33 外形图号 KSPDA0223ED。图上写 Photosensitive area、2.4 × 2.4、3.55、4.65、Index mark、Photosensitive surface、Silicone resin、0.63、0.6、0.31、0.33、0.55、0.6、4.05、NC、Anode、Cathode、3 × P0.8 = 2.4、(8 ×)R0.175。公差写 Tolerance unless otherwise noted: ±0.1，并写 Chip position accuracy with respect to package center: ±0.1。± 是 U+00B1。S16008-66 外形图号 KSPDA0224EC。图上写 6.8、5.8、8.0、0.6 ± 0.1、0.9 ± 0.11、1.22、5.5、Index mark 2 × P2.6 = 5.2、(6 ×) ɸ0.6，ɸ 是 U+0278。公差写 ±0.15，芯片位置写 -0.1 ≤ X ≤ +0.1 和 -0.1 ≤ Y ≤ +0.1，≤ 是 U+2264。S16008-1010 外形图号 KSPDA0230EB。图上写 11.6、10.0、12.8、7.9、0.6 ± 0.1、0.9 ± 0.11、1.22、2 × P3.6 = 7.2、(6 ×) ɸ1.0。推荐焊盘图号依次是 KSPDC0101EB、KSPDC0105EB、KSPDC0109EB。包装图号依次是 KSPDC0102EA、KSPDC0106EB、KSPDC0110EB。S16008-33 包装写 1000 pcs/reel。另外两只写 100 pcs/reel。包装状态写 Reel and desiccant in moisture-proof packaging (vacuum-sealed)。回流焊图号 KSPDB0419EA。手册写 Peak temperature 260 °C max.。贮存期写成 S16008-33 4 weeks、S16008-66 168 hours、S16008-1010 72 hours。回流焊注意事项的项目符号是 ∙，∙ 是 U+2219。∙ 后面是 U+0007。文中 30 ℃ 的 ℃ 是 U+2103。相关信息的项目符号是 ‧，‧ 是 U+2027。手册写 Precautions，下一行写 Disclaimer 和 Precautions / Surface mount type products。手册写 Catalogs，下一行写 Technical note / Si photodiodes。产品页写 Selection guide 和 Technical note。手册相关信息地址写成 www.hamamatsu.com/sp/ssd/doc_en.html。末页写 Information described in this material is current as of March 2026.，March 后面没有逗号。目录号和日期分成两行，先写 Cat. No. KSPD1091E09，下一行写 Mar. 2026 DN。末页写 Created in Japan。记为约 2026 年 3 月。`;

const s16014Measure =
  "规格表没有类型，没有截止频率，也没有窗材料。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Typ. 写在温度前面，Photosensitivity: λ=220 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=10 mV，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，Noise equivalent power: V<sub>R</sub>=0 V, λ=λp，unless otherwise noted。这一页把 equivalent 拼对了。测量条件没有写上升时间。";

const placeS16014 =
  "手册应用写 Water quality and atmosphere analysis、UV monitors (mercury lamp, etc.)。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF，也没有写飞行时间。带通滤光片做的是单色光度，不是按波段成像，所以不放在技术下面。";

const s16014SheetLead =
  `手册仍是 ${s12742Sheet}。文件名是 s12742_series_kspd1082e.pdf。目录号 KSPD1082E08。pdf 信息里的 Title 是 Si photodiodes S12742 series, S16014-220。封面写 Si photodiodes，再写 S12742 series, S16014-220。副题分成两行：Photodiode with a filter for monochromatic light，下一行写 (220, 254, 275 nm) detection。产品页二级标题写成 Photodiode with band-pass filter for monochromatic light (220 nm) detection。索引 productExp 也是这一句。正文写 The S12742 series is a photodiode that has a built-in band-pass filter and is sensitive only to monochromatic light. The series consists of three types with different center sensitively wavelengths: 220 nm, 254 nm, and 275 nm. S16014-220 is a miniaturized photodiode with a built-in bandpass filter and a center sensitivity wavelength of 220 nm. These products have an extremely narrow response wavelength half width (FWHM), allowing accurate photometry with little stray light. They can be customized to support other peak sensitivity wavelengths such as 340 nm and 560 nm.。sensitively 是手册原文。band-pass 有连字符，后面的 bandpass 没有连字符。特性没有连字符：With monochromatic light filter、Narrow spectral response half width (FWHM)、Small package: TO-18 (S16014-220)。应用写 Water quality and atmosphere analysis、UV monitors (mercury lamp, etc.)。产品页没有应用栏。结构表这一只感光面积 1.1 × 1.1 mm，× 是 U+00D7。封装 TO-18，单位写成横线。反向电压 5 V，符号写成 VR max。工作温度 -20 to +60 °C，贮存温度 -55 to +80 °C，° 是 U+00B0，条件写 No dew condensation*。星号注写成 *W，下一行 hen 前面是 U+0007。Note 写成 Note:，冒号后面是 U+0007，再写 Exceeding。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。这一只中心波长最小 216 nm、典型 220 nm、最大 224 nm。半宽最小 7.5 nm、典型 11 nm、最大 14.5 nm。光灵敏度条件 λ=CWL，最小 3.5 mA/W、典型 6 mA/W。暗电流条件 VR=10 mV，最大 10 pA。温度系数符号写成 TCID，典型 1.12 times/°C，和 S12742 共用。上升时间条件 VR=0 V, RL=1 kΩ，Ω 是 U+2126，典型 0.1 µs，µ 是 U+00B5。终端电容条件 VR=0 V, f=10 kHz，典型 25 pF。分流电阻条件 VR=10 mV，最小 1 GΩ、典型 10 GΩ。噪声等效功率条件 VR=0 V, λ=λp，典型写成 2.3 × 10-13，× 两边有空格，指数没有写成上标。单位写成 W/Hz1/2，1/2 没有写成上标。光谱图号 KSPDB0390EB，条件 (Typ. Ta=25 °C)，曲线标 S12742-254、S12742-220, S16014-220 和 S12742-275。第 2 页文本层把 Dark 的 Da 拆掉，印成 rk current vs. reverse voltage。暗电流图号 KSPDB0332EB，条件写成 (Typ. Ta，后面是 U+001F，再写 25 °C)，没有写成等号。终端电容图号 KSPDB0335EB，条件 (Typ. Ta=25 °C)。外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。产品页锚点写成 Dimensional outline，是单数。这一只外形图号 KSPDA0233EA。图上写 ϕ1.7、ϕ5.4、ϕ3.0、ϕ4.7、Photosensitive area、1.1 × 1.1、Photosensitive surface、3.6、1.53、(13.5)、ϕ0.45 Lead、ϕ2.54。ϕ 是 U+03D5。公差写 Tolerance unless otherwise noted: ±0.2，± 是 U+00B1。感光面中心对管帽中心写成 -0.3≤X≤+0.3 和 -0.3≤Y≤+0.3，≤ 是 U+2264，≤ 两边没有空格。窗玻璃那句写 The glass window may extend a maximum of 0.1 mm above the upper surface of the cap。紫外注意事项的项目符号是 ∙，∙ 是 U+2219。∙ 后面是 U+0007。product's 的撇号是 U+2019。相关信息写 Precautions / Metal, ceramic, plastic package products，ceramic 和 plastic 是小写。产品页写成 Metal, Ceramic, Plastic。手册写 Catalog，产品页写 Selection guide。S12742 已经单独成页，前缀不同，不放进这一页。末页写 Information described in this material is current as of February 2025.，February 后面没有逗号。最后一行写 Cat. No. KSPD1082E08 Feb. 2025 DN，E08 和 Feb 之间有一个空格。末页印销售地址，地址写 Chuo-ku。记为约 2025 年 2 月。`;

const s16392Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s16392-01ct_kpin1096e.pdf";

const s16392Measure =
  "规格表没有类型，没有上升时间，没有窗材料，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ. 写在温度后面，Photosensitivity: λ=960 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=12 V，Cutoff frequency: V<sub>R</sub>=12 V，Terminal capacitance: V<sub>R</sub>=12 V, f=1 MHz，f=1 MHz 后面有一个逗号，再有两个空格，才写 unless otherwise noted。手册光灵敏度条件写成 λ=λp。手册截止频率条件还写了 RL=50 Ω 和 λ=780 nm, -3 dB。测量条件没有写上升时间。";

const placeS16392 =
  "手册应用写 FSO (free space optics)、Optical switches 和 Laser radar, etc.。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF，也没有写飞行时间。产品页图题写 Spectral response，是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s16392Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。表面贴装注意事项 Precautions / Surface mount type products 标 407 KB/PDF，文件名是 kxx-a12029-eng.pdf。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，文件名是 si_pd_kspd0001e.pdf。技术笔记写成 Technical note / Si photodiodes，标 2.8 MB/PDF，文件名是 si_pd_kspd9001e.pdf。";

const s16392SheetLead =
  `手册 ${s16392Sheet}。文件名是 s16392-01ct_kpin1096e.pdf。目录号 KPIN1096E01。pdf 信息里的 Title 是 Si PIN photodiode S16392-01CT。封面写 Si PIN photodiode，再写 S16392-01CT。副题是一行：COB type, applicable to lead-free solder reflow，reflow 的 fl 没有写成连字。产品页二级标题和索引 productExp 把 reflow 写成 reﬂow，ﬂ 是 U+FB02。正文写 The S16392-01CT is a Si PIN photodiode for visible to near infrared range and is compatible with lead-free solder reflow processes. The small and thin leadless package allows reducing the mount area on a printed circuit board.。特性没有连字符：COB type, small and thin leadless package、Photosensitive area: 2.77 × 2.77 mm、High sensitivity: 0.7 A/W (λ=960 nm)。× 是 U+00D7。应用写 FSO (free space optics)、Optical switches、Laser radar, etc.。产品页没有应用栏。结构表感光面积 2.77 × 2.77 mm。封装 Surface mount type glass epoxy，单位写成横线。密封材料 Silicone。反向电压 20 V，符号写成 VR max，条件 Ta=25 °C。工作温度 -25 to +85 °C，贮存温度 -40 to +100 °C，° 是 U+00B0，条件写 No dew condensation*1。焊接温度 260 (2 times)*2。注 *1 写成 *1: W，下一行 hen 前面是 U+0007。注 *2 写 Reflow soldering, JEDEC J-STD-020 MSL 4, see P.6。Note 写成 Note:，冒号后面是 U+0007，再写 Exceeding。电特性表头写成 Electrical and optical characterisitcs (Ta=25 °C)，characterisitcs 少了一个 c。光谱范围典型 320 to 1100 nm。峰值典型 960 nm。光灵敏度条件 λ=λp，最小 0.6 A/W、典型 0.7 A/W。暗电流条件 VR=12 V，典型 0.1 nA、最大 10 nA。温度系数符号写成 TCID，条件 VR=12 V，典型 1.15 times/°C。截止频率条件分成两行：VR=12 V, RL=50 Ω，Ω 是 U+2126，下一行写 λ=780 nm, -3 dB，最小 10 MHz、典型 25 MHz。终端电容条件 VR=12 V, f=1 MHz，典型 15 pF、最大 30 pF。没有上升时间，也没有噪声等效功率。光谱图号 KPINB0461EA，条件 (Typ. Ta=25 °C)，图上写 QE=100%。温度特性图号 KPINB0466EA，条件只写 (Typ.)，纵轴写 Photosensitivity temperature coefficient (%/℃)，℃ 是 U+2103。线性图号 KPINB0467EA，条件写成 (Typ. Ta=25 °C, light source: 2856 K, VR=0 V)，纵轴写 Short circuit current (A)，µ 是 U+00B5。暗电流图号 KPINB0462EA，条件 (Typ. Ta=25 °C)。终端电容图号 KPINB0463EA，条件 (Typ. Ta=25 °C)。暗电流温度图号 KPINB0464EA，条件写成 (Typ. VR=12 V)。指向性图号 KPINB0465EA，条件写成 (Typ. Ta=25 °C, light source: tungsten lamp)。外形图题写 Dimensional outline (unit: mm)，outline 是单数。图号 KPINA0128EA。图上写 Photosensitive area、(2.77 × 2.77)、Index mark、Photosensitive surface、0.25、4.2*、Center of photosensitive area、0.3、(0.5)、1.12 ± 0.2、0.55、0.7、(1.1) 2.0、2.7、0.75、Anode、Cathode (common)、Au electrode。± 是 U+00B1。公差写 Tolerance unless otherwise noted: ±0.1, ±2°。芯片位置写 Chip position accuracy with respect to package dimensions marked*，下一行写 X, Y≤±0.2，后面是 U+001F，再写 ≤±2°，≤ 是 U+2264。推荐焊盘图号 KPINC0042EA，图上写 0.95、0.9、1.0 1.0、3.5。包装图号 KPINC0043EA。包装写 2000 pcs/reel。包装状态写 Reel and desiccant in moisture-proof packaging (vacuum-sealed)。载带写 Embossed tape (unit: mm, material: PC, electrically conductive)。Countmark 后面写成 (10 poket step)，poket 少了一个 c。第 5 页文本层把 Standard 拆掉，印成 d packing specifications。回流焊图号 KPINB0385EA。手册写 Peak temperature 260 °C max.、230 °C min.，预热 60 to 120 s，加热 20 to 40 s。回流焊注意事项的项目符号是 ‧，‧ 是 U+2027。‧ 后面是 U+0007。第一条写 After unpacking, store this device in an environment at a temperature of 5 to 30 °C and a humidity below 60%, and perform reflow soldering on this device within 72 hours.。第二条写 The effect that the product receives during reflow soldering varies depending on the circuit board and reflow oven that are used. Before actual cleaning, check for any problems by testing out the cleaning methods in advance. A sudden temperature rise and cooling may be the cause of trouble, so make sure that the temperature change is within 4 °C per second.。末页写 Information described in this material is current as of February 2023.，February 后面没有逗号。最后一行写 Cat. No. KPIN1096E01 Feb. 2023 DN，E01 和 Feb 之间有一个空格。末页印 Solid State Division，地址写 Higashi-ku。记为约 2023 年 2 月。`;

const s16586Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s16586_kspd1094e.pdf";

const s16586Measure =
  "规格表没有类型，没有上升时间，也没有窗材料。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，逗号后面有两个空格，Photosensitivity: λ=780 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=10 V，Cutoff frequency: 后面有两个空格，再写 *1 V<sub>R</sub>=10 V, *2 V<sub>R</sub>=20 V，Terminal capacitance: V<sub>R</sub>=10 V, f=1 MHz，Noise equivalent power: V<sub>R</sub>=10 V, λ=λp，unless otherwise noted。手册光灵敏度条件写成 λ=λp。手册截止频率条件还写了 RL=50 Ω 和 -3 dB。测量条件没有写上升时间。";

const placeS16586 =
  "手册应用写 Power monitor for UV light sources、Analytical instruments、Optical measurement equipment。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF，也没有写飞行时间。产品页图题写 Spectral response，是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s16586Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。金属、陶瓷、塑料封装注意事项写成 Precautions / Metal, Ceramic, Plastic products，标 290 KB/PDF，文件名是 kxx-a12028-eng.pdf。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，文件名是 si_pd_kspd0001e.pdf。技术笔记写成 Technical note / Si photodiodes，标 2.8 MB/PDF，文件名是 si_pd_kspd9001e.pdf。";

const s16586SheetLead =
  `手册 ${s16586Sheet}。文件名是 s16586_kspd1094e.pdf。目录号 KSPD1094E04。pdf 信息里的 Title 是 Si photodiode S16586，没有写 PIN。封面写 Si PIN photodiode，再写 S16586。副题分成两行：High UV resistance, high-speed response,，下一行写 photodiodes for UV monitor，photodiodes 是复数。产品页二级标题和索引 productExp 把这两行合成一行。正文写 The S16586 is a high-speed response Si PIN photodiode that has achieved high reliability for monitoring ultraviolet light. They exhibit low sensitivity deterioration under UV light irradiation and are suitable for applications such as monitoring intense UV light sources.。主语是 is，后面写成 They。特性没有连字符：With UV glass window (hermetically sealed)、High sensitivity in UV region、High-speed response、High reliability for monitoring UV light irradiation、No resin that causes outgassing。产品页最后一条写成 Resin material not used。应用写 Power monitor for UV light sources、Analytical instruments、Optical measurement equipment。产品页没有应用栏。结构表头写成 Structure/Absolute maximum ratings (Ta=25 °C, unless otherwise noted)。感光面积写成 ϕ0.8 mm，ϕ 是 U+03D5。产品页和索引写成 φ0.8 mm，φ 是 U+03C6。封装 TO-18，单位写成横线。窗材料 UV glass。反向电压 30 V，符号写成 VR，没有写 max。工作温度 -40 to +100 °C，贮存温度 -55 to +125 °C，° 是 U+00B0，条件写 No dew condensation*。星号注写成 *W，下一行 hen 前面是 U+0007。environments 是复数。Note 写成 Note: E，下一行 xceeding 前面是 U+0007。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。光谱范围典型 190 to 1000 nm。峰值典型 780 nm。光灵敏度条件 λ=λp，典型 0.38 A/W。暗电流条件 VR=10 V，典型 15 pA、最大 500 pA。产品页和索引把暗电流最大写成 15 pA。温度系数符号写成 ICID，条件 VR=10 V，典型 1.15 times/°C。截止频率分成两组：VR=10 V, RL=50 Ω，Ω 是 U+2126，下一行写 -3 dB，典型 300 MHz；VR=20 V, RL=50 Ω，下一行写 -3 dB，典型 500 MHz。终端电容条件 VR=10 V, f=1 MHz，典型 3.5 pF。噪声等效功率条件 VR=10 V, λ=λp，典型写成 5.8 × 10-15，× 两边有空格，指数没有写成上标。单位写成 W/Hz1/2，1/2 没有写成上标。没有上升时间。光谱图号 KSPDB0442EB，条件 (Typ. Ta=25 °C)，图上写 QE=100%。第 2 页文本层把 Photosensitivity 拆掉，留下 te。紫外照射后光谱变化图号 KSPDB0447EB，条件写成 (Typ. Ta=25 °C, D2 lamp: 30 W, irradiation distance: approx. 70 mm, irradiation time: 1000 h)，曲线标 S16586 和 Conventional type。温度特性图号 KSPDB0443EA，条件只写 (Typ.)，纵轴写 Temperature coefficient (%/°C)。指向性图号 KSPDB0444EA，条件写成 (Typ. Ta=25 °C, light source: tungsten lamp)。暗电流图号 KSPDB0445EA，条件 (Typ. Ta=25 °C)。终端电容图号 KSPDB0446EA，条件 (Typ. Ta=25 °C)。截止频率图号 KSPDB0448EA，条件写成 (λ=409 nm, RL=50 Ω, -3 dB)，这里的 Ω 是 U+03A9。外形图题写 Dimensional outline (unit: mm)，outline 是单数。图号 KSPDA0232EA。图上写 ϕ3.0 ± 0.2、Window、ϕ5.4 ± 0.2、ϕ4.7 ± 0.1、X、Y、Photosensitive area、ɸ0.8，ɸ 是 U+0278，UV glass、Photosensitive surface、3.7 ± 0.2、1.9 ± 0.2、0.4 MAX、(12.7)、ϕ0.43 Lead、ϕ2.54 ± 0.2、Case。± 是 U+00B1。感光面中心对管帽中心写成 -0.2≤X≤+0.2 和 -0.2≤Y≤+0.2，≤ 是 U+2264，≤ 两边没有空格。窗玻璃那句写 The UV glass window may extend a maximum of 0.1 mm beyond the upper surface of the cap。紫外注意事项标题写 Precautions against UV light exposure。项目符号是 ∙，∙ 是 U+2219。第一条写成 ∙W，下一行 hen 前面是 U+0007。文中 product's 的 ’ 是 U+2019。相关信息的项目符号也是 ∙。手册写 Precautions，下一行写 Disclaimer 和 Precautions / Metal, ceramic, plastic package products，ceramic 和 plastic 是小写。产品页写成 Metal, Ceramic, Plastic。手册写 Catalogs，下一行写 Technical note / Si photodiodes。产品页写 Selection guide 和 Technical note。手册相关信息地址写成 www.hamamatsu.com/sp/ssd/doc_en.html。末页写 Information described in this material is current as of February 2025.，February 后面没有逗号。最后一行写 Cat. No. KSPD1094E04 Feb. 2025 DN，E04 和 Feb 之间有一个空格。末页印 Solid State Division，地址写 Chuo-ku。记为约 2025 年 2 月。`;

const s16765Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s16765-01ms_etc_kspd1092e.pdf";

const s16765Measure =
  "规格表没有类型，没有反向电压，没有截止频率，没有窗材料，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ. 写在温度后面，Photosensitivity: λ=λp，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=1 V，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，unless otherwise noted。测量条件没有写上升时间。";

const placeS16765 =
  "手册应用写 Exposure meters、Illuminometers、Copiers、Display light control、Optical switches。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF，也没有写飞行时间。产品页图题写 Spectral response，是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s16765Docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。金属、陶瓷、塑料封装注意事项写成 Precautions / Metal, Ceramic, Plastic products，标 290 KB/PDF，文件名是 kxx-a12028-eng.pdf。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，文件名是 si_pd_kspd0001e.pdf。技术笔记写成 Technical note / Si photodiodes，标 2.8 MB/PDF，文件名是 si_pd_kspd9001e.pdf。";

const s16765SheetLead =
  `手册 ${s16765Sheet}。文件名是 s16765-01ms_etc_kspd1092e.pdf。目录号 KSPD1092E02。pdf 信息里的 Title 是 Si photodiodes S16765/S16838/S16840 series。封面写 Si photodiodes，再写 S16765/S16838/S16840 series。副题是一行：Low dark current, premolded packages。正文写 These are photodiodes that offer low dark current to measure low to high illumination with high accuracy. The premolded package is designed to block stray light from the side and back of the package to reaching the photosensitive area.。特性没有连字符：S16838-01MS : For visible range、S16838/S16840-02MS: For visible to IR range、S16765-01MS : For visible to near IR range。S16838-01MS 后面的冒号前面有空格，S16765-01MS 后面的冒号前面也有空格。应用写 Exposure meters、Illuminometers、Copiers、Display light control、Optical switches。产品页没有应用栏。结构表头写成 Structure /Absolute maximum ratings，斜杠前面有一个空格。这一只感光面积 2.8 × 2.4 mm，× 是 U+00D7。封装 Plastic，印在四只中间。窗材料 Silicone resin。反向电压 10 V，符号写成 VR max，印在四只中间。工作温度 -10 to +60*1，贮存温度 -20 to +70*1，° 是 U+00B0，也印在四只中间。注 *1 写成 *1: N，下一行 o 前面是 U+0007。Note 写成 Note:，冒号后面是 U+0007，再写 Exceeding。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。这一只光谱范围 320 to 1000 nm，峰值 720 nm。光灵敏度条件 λp，典型 0.4 A/W。GaP LED 560 nm 典型 0.33 A/W。He-Ne laser 633 nm 典型 0.37 A/W。红外灵敏度比写成横线。短路电流条件 100 lx，典型 3.1 µA，µ 是 U+00B5。短路电流温度系数典型 0.1 %/°C。暗电流条件 VR=1 V，最大 20 pA。温度系数符号写成 TCID，这一只是空白，1.12 印在 S16838-01MS 和 S16838-02MS 中间。上升时间条件 VR=0 V, RL=1 kΩ，Ω 是 U+2126，典型 0.5 µs。终端电容条件 VR=0 V, f=10 kHz，典型 200 pF。分流电阻条件 VR=10 mV，典型 50 GΩ，最小是空白。没有截止频率，也没有噪声等效功率。光谱图号 KSPDB0427EA，条件 (Typ. Ta=25 °C)，图上写 QE=100%，曲线标 S16838/S16840-02MS、S16765-01MS 和 S16838-01MS。温度特性图号 KSPDB0428EA，条件只写 (Typ.)。上升时间图号 KSPDB0429EA，条件写成 (Typ. Ta=25 °C, VR=0 V)。暗电流图号 KSPDB0430EA，条件 (Typ. Ta=25 °C)。分流电阻图号 KSPDB0431EA，条件写成 (Typ. VR=10 mV)。线性图号 KSPDB0432EB，条件写成 (Typ. Ta=25 °C, “A” light source fully illuminated)，“ 是 U+201C，” 是 U+201D。指向性图号 KSPDB0433EA 标 S16838-01MS，KSPDB0434EA 标 S16838-02MS, S16765-01MS，KSPDB0436EA 标 S16840-02MS，条件都写成 (Typ. Ta=25 °C, light source: tungsten lamp)。外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。产品页锚点写成 Dimensional outline，是单数。这一只外形图号 KSPDA0226EA，和图上的 S16838-02MS 共用。图上写 Photosensitive area、2.8 × 2.4、(3)、8.0-0.25、+0、(0.6) (1)* (0.6)、0.45、6.0-0.3、+0.1、Photosensitive surface、A、2.5 ± 0.2、0.5、9.0 ± 1.0、0.7、5.0 ± 0.2。± 是 U+00B1。A 这一栏 S16838-02MS 写 0.7，S16765-01MS 写 0.6。公差写 Tolerance unless otherwise noted: ±0.15。并写 Values in parentheses indicate reference value. 和 * Tie-bar cut area (no plating)。第 4 页文本层把 Dimensional 拆开，印成 imensional outline。焊接条件写 Solder temperature 260 °C max. (once, less than 5 s)，备注写 at least 2 mm away from lead roots。Note 写成 Note: W，下一行 hen 前面是 U+0007。相关信息的项目符号是 ∙，∙ 是 U+2219。手册写 Precautions，下一行写 Disclaimer 和 Metal, ceramic, plastic package products。产品页写成 Precautions / Metal, Ceramic, Plastic products。手册写 Technical note，下一行写 Si photodiodes。产品页写 Selection guide 和 Technical note / Si photodiodes。手册相关信息地址写成 www.hamamatsu.com/sp/ssd/doc_en.html。S16838、S16839 和 S16840 是别的前缀，不放进这一页。末页写 Information described in this material is current as of March 2024.，March 后面没有逗号。最后一行写 Cat. No. KSPD1092E02 Mar. 2024 DN，E02 和 Mar 之间有一个空格。末页印 Solid State Division，地址写 Chuo-ku。记为约 2024 年 3 月。`;

const s16838Page =
  "产品页没有写发布日期。导语写 Si photodiode。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句，写 These are premolded package photodiodes that offer low dark current. There is little stray light incident from the side and back of the package to the photosensitive area, and they can measure from low to high illumination with high accuracy.。可见正文不是这一句。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Low dark current, premolded packages。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 These are photodiodes that offer low dark current to measure low to high illumination with high accuracy. The premolded package is designed to block stray light from the side and back of the package to reaching the photosensitive area.。正文段末尾没有 br。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符。第一条冒号后面是不换行空格 U+00A0，写成 S16838-01MS: 再写 For visible range。第二条连字符后面是不换行空格，写成 S16838/S16840-02MS: For visible to IR range。第三条连字符后面是不换行空格，冒号后面也是不换行空格，并把 visible 拆成 v isible，写成 S16765-01MS: For v isible to near IR range。产品页没有写应用栏。下载标 348 KB/PDF。主图没有 alt。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents，没有 Notice。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。";

const s16838Measure =
  "规格表没有类型，没有反向电压，没有截止频率，没有窗材料，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ. 写在温度后面，Photosensitivity: λ=λp，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=1 V，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，unless otherwise noted。测量条件没有写上升时间。";

const s16838Graph =
  "光谱图是 svg，data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_15_new_Product_graph_svg/KSPDB0427.svg。目录名是 03_15_new_Product_graph_svg。光谱图没有 alt。";

const placeS16838 =
  "手册应用写 Exposure meters、Illuminometers、Copiers、Display light control、Optical switches。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF，也没有写飞行时间。产品页图题写 Spectral response，是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s16838SheetLead =
  `手册仍是 ${s16765Sheet}。文件名是 s16765-01ms_etc_kspd1092e.pdf。目录号 KSPD1092E02。pdf 信息里的 Title 是 Si photodiodes S16765/S16838/S16840 series。封面写 Si photodiodes，再写 S16765/S16838/S16840 series。副题是一行：Low dark current, premolded packages。正文和特性与 S16765-01MS 那一页相同。特性写 S16838-01MS : For visible range，以及 S16838/S16840-02MS: For visible to IR range。应用写 Exposure meters、Illuminometers、Copiers、Display light control、Optical switches。产品页没有应用栏。结构表头写成 Structure /Absolute maximum ratings，斜杠前面有一个空格。这两只感光面积都是 2.8 × 2.4 mm，× 是 U+00D7。封装 Plastic，印在四只中间。S16838-01MS 窗材料写 Visual-compensation filter。S16838-02MS 窗材料写 Silicone resin。反向电压 10 V，符号写成 VR max，印在四只中间。工作温度 -10 to +60*1，贮存温度 -20 to +70*1，° 是 U+00B0，也印在四只中间。注 *1 写成 *1: N，下一行 o 前面是 U+0007。Note 写成 Note:，冒号后面是 U+0007，再写 Exceeding。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。暗电流条件 VR=1 V，最大 10 pA，印在 S16838-01MS 和 S16838-02MS 中间。温度系数符号写成 TCID，典型 1.12 times/°C，也印在这两只中间。上升时间条件 VR=0 V, RL=1 kΩ，Ω 是 U+2126，典型 2.5 µs，µ 是 U+00B5，也印在这两只中间。终端电容条件 VR=0 V, f=10 kHz，典型 700 pF，也印在这两只中间。分流电阻条件 VR=10 mV，最小 10 GΩ、典型 100 GΩ，也印在这两只中间。没有截止频率，也没有噪声等效功率。光谱图号 KSPDB0427EA，条件 (Typ. Ta=25 °C)，图上写 QE=100%。指向性图号 KSPDB0433EA 标 S16838-01MS，KSPDB0434EA 标 S16838-02MS, S16765-01MS。外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。产品页锚点写成 Dimensional outline，是单数。S16838-01MS 外形图号 KSPDA0225EA，图上写 Filter。S16838-02MS 外形图号 KSPDA0226EA，和 S16765-01MS 共用，A 这一栏写 0.7。公差写 Tolerance unless otherwise noted: ±0.15，± 是 U+00B1。S16765-01MS、S16839 和 S16840 是别的前缀，不放进这一页。末页写 Information described in this material is current as of March 2024.，March 后面没有逗号。最后一行写 Cat. No. KSPD1092E02 Mar. 2024 DN，E02 和 Mar 之间有一个空格。末页印 Solid State Division，地址写 Chuo-ku。记为约 2024 年 3 月。`;

const s16839Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s16839-01ms_kspd1093e.pdf";

const s16839Measure =
  "规格表没有类型，没有反向电压，没有截止频率，没有窗材料，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ. 写在温度后面，Photosensitivity: λ=λp，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=1 V，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，unless otherwise noted。测量条件没有写上升时间。";

const placeS16839 =
  "手册应用写 Illuminometer、Luminance meter。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF，也没有写飞行时间。产品页图题写 Spectral response，是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s16839SheetLead =
  `手册 ${s16839Sheet}。文件名是 s16839-01ms_kspd1093e.pdf。目录号 KSPD1093E01。pdf 信息里的 Title 是 Si photodiode S16839-01MS。封面写 Si photodiode，再写 S16839-01MS。副题分成两行：Photodiode with sensitivity close to spectral，下一行写 luminous efficiency。产品页二级标题和索引 productExp 把这两行合成一行。正文写 The S16839-01MS is a Si photodiode having a spectral response characteristic that is more similar to the human eye sensitivity (spectral luminous efficiency) than our visible-compensated sensors (S16838-01MS, etc.).。特性没有连字符。第一条文本层把 S 拆掉，印成 pectral response analogous to CIE spectral luminous efficiency。后面写 Spectral response range: 480 to 660 nm、Peak sensitivity wavelength: 550 nm、Premolded package for reliability、Photosensitive area: 2.4 × 2.8 mm、High-speed response: 0.5 µs (VR=0 V, RL=1 kΩ)。× 是 U+00D7。µ 是 U+00B5。Ω 是 U+2126。应用写 Illuminometer、Luminance meter。产品页没有应用栏。绝对最大额定表头写 Absolute maximum ratings (Ta=25 °C)，° 是 U+00B0。反向电压 10 V，符号写成 VR max。工作温度 -10 to +60 °C，贮存温度 -20 to +70 °C，条件写 No dew condensation*1。注 *1 写成 *1:，冒号后面是 U+0007，下一行写 When。Note 写成 Note:，冒号后面是 U+0007，再写 Exceeding。电特性表头写 Electrical and optical characteristics (Ta=25 °C)，没有写 Typ.。光谱范围典型 480 to 660 nm。峰值典型 550 nm。光灵敏度写成 Photo sensitivity，中间有一个空格，条件 λ=λp，典型 0.38 A/W。短路电流条件 100 lx, 2856 K，最小 0.37 µA、典型 0.43 µA。暗电流条件 VR=1 V，典型 2 pA、最大 20 pA。上升时间条件 VR=0 V, RL=1 kΩ，典型 0.5 µs。终端电容条件 VR=0 V, f=10 kHz，典型 200 pF。没有截止频率，也没有噪声等效功率，也没有分流电阻。光谱图号 KSPDB0133EC，条件 (Typ. Ta=25 °C)，图上写 QE=100 %，百分号前面有一个空格。相对光谱图号 KSPDB0438EA，条件 (Typ. Ta=25 °C)，图上写 CIE luminous spectral efficiency。第 2 页文本层把 Typical 拆掉，留下 cal short circuit current ve illuminance。线性图号 KSPDB0341EA，条件写成 (Typ. Ta=25 °C, VR=0 V, 2856 K)。暗电流图号 KSPDB0144EA，条件 (Typ. Ta=25 °C)。终端电容图号 KSPDB0145EA，条件 (Typ. Ta=25 °C)。指向性图号 KSPDB0437EA，条件写成 (Typ. Ta=25 °C, light source: tungsten lamp)。外形图题写 Dimensional outline (unit: mm)，outline 是单数。图号 KSPDA0229EA。图上写 Photosensitive area、2.8 × 2.4、Filter、Photosensitive surface。公差写 Tolerance unless otherwise noted: ±0.15，± 是 U+00B1。并写 Values in parentheses indicate reference value. 和 * Tie-bar cut area (no plating)。焊接条件写 Solder temperature 260 °C max. (once, less than 5 s)，备注写 at least 1.5 mm away from lead roots。Note 写成 Note:，冒号后面是 U+0007，再写 When setting the soldering conditions。相关信息的项目符号是 ∙，∙ 是 U+2219。手册写 Precautions，下一行写 Disclaimer 和 Metal, ceramic, plastic package products。产品页写成 Precautions / Metal, Ceramic, Plastic products。手册写 Technical note，下一行写 Si photodiodes。产品页写 Selection guide 和 Technical note / Si photodiodes。手册相关信息地址写成 www.hamamatsu.com/sp/ssd/doc_en.html。S16838 是别的前缀，不放进这一页。末页写 Information described in this material is current as of March 2024.，March 后面没有逗号。最后一行写 Cat. No. KSPD1093E01 Mar. 2024 DN，E01 和 Mar 之间有一个空格。末页印 Solid State Division，地址写 Chuo-ku。记为约 2024 年 3 月。`;

const s16840SheetLead =
  `手册仍是 ${s16765Sheet}。文件名是 s16765-01ms_etc_kspd1092e.pdf。目录号 KSPD1092E02。pdf 信息里的 Title 是 Si photodiodes S16765/S16838/S16840 series。封面写 Si photodiodes，再写 S16765/S16838/S16840 series。副题是一行：Low dark current, premolded packages。正文和特性与 S16765-01MS 那一页相同。特性写 S16838/S16840-02MS: For visible to IR range。应用写 Exposure meters、Illuminometers、Copiers、Display light control、Optical switches。产品页没有应用栏。结构表头写成 Structure /Absolute maximum ratings，斜杠前面有一个空格。这一只感光面积 1.3 × 1.3 mm，× 是 U+00D7。封装 Plastic，印在四只中间。窗材料 Silicone resin，印在 S16838-02MS 和这一只中间。反向电压 10 V，符号写成 VR max，印在四只中间。工作温度 -10 to +60*1，贮存温度 -20 to +70*1，° 是 U+00B0，也印在四只中间。注 *1 写成 *1: N，下一行 o 前面是 U+0007。Note 写成 Note:，冒号后面是 U+0007，再写 Exceeding。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。这一只光谱范围 320 to 1100 nm，峰值 960 nm。光灵敏度条件 λp，典型 0.58 A/W。GaP LED 560 nm 典型 0.33 A/W。He-Ne laser 633 nm 典型 0.38 A/W。红外灵敏度比写成横线。短路电流条件 100 lx，典型 1.3 µA，µ 是 U+00B5。短路电流温度系数典型 0.1 %/°C。暗电流条件 VR=1 V，最大 10 pA。温度系数符号写成 TCID，这一只是空白。上升时间条件 VR=0 V, RL=1 kΩ，Ω 是 U+2126，典型 0.5 µs。终端电容条件 VR=0 V, f=10 kHz，典型 200 pF。分流电阻条件 VR=10 mV，典型 250 GΩ，最小是空白。没有截止频率，也没有噪声等效功率。光谱图号 KSPDB0427EA，条件 (Typ. Ta=25 °C)，图上写 QE=100%，曲线标 S16838/S16840-02MS。上升时间图和暗电流图都标了 S16840-02MS。指向性图号 KSPDB0436EA 标 S16840-02MS，条件写成 (Typ. Ta=25 °C, light source: tungsten lamp)。外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。产品页锚点写成 Dimensional outline，是单数。这一只外形图号 KSPDA0228EA。图上写 Photosensitive area、□1.3、Photosensitive surface。公差写 Tolerance unless otherwise noted: ±0.15，± 是 U+00B1。并写 Values in parentheses indicate reference value. 和 * Tie-bar cut area (no plating)。第 5 页文本层把 Dimensional 拆开，印成 imensional outline。焊接条件写 Solder temperature 260 °C max. (once, less than 5 s)，备注写 at least 2 mm away from lead roots。S16765、S16838 和 S16839 是别的前缀，不放进这一页。末页写 Information described in this material is current as of March 2024.，March 后面没有逗号。最后一行写 Cat. No. KSPD1092E02 Mar. 2024 DN，E02 和 Mar 之间有一个空格。末页印 Solid State Division，地址写 Chuo-ku。记为约 2024 年 3 月。`;

const s17348Sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s17348_kpin1098e.pdf";

const s17348Measure =
  "规格表没有类型，没有上升时间，没有窗材料，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ. 写在温度后面，Photosensitivity: λ=1060 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=100 V，Cutoff frequency: V<sub>R</sub>=100 V, R<sub>L</sub>=50 Ω，Ω 是 U+03A9，λ=1060 nm，Terminal capacitance: V<sub>R</sub>=100 V, f=10 kHz，unless otherwise noted。测量条件没有写上升时间。";

const placeS17348 =
  "手册应用写 Fiber laser detection、YAG laser detection、Analytical instrument, etc.。这些句子对不上本站的应用标签，所以不放在应用下面。没有写 TOF，也没有写飞行时间。产品页图题写 Spectral response，是一条灵敏度曲线，不是按波段成像，所以不放在技术下面。";

const s17348SheetLead =
  `手册 ${s17348Sheet}。文件名是 s17348_kpin1098e.pdf。目录号 KPIN1098E01。pdf 信息里的 Title 是 Si PIN photodiode S17348。封面写 Si PIN photodiode，再写 S17348。副题分成两行：Si PIN photodiode for visible to infrared，下一行写 photometry。产品页二级标题和索引 productExp 把这两行合成一行。正文写 The S17348 is a Si PIN photodiode developed for YAG lasers (1060 nm). High photosensitivity of 0.37 A/W at 1060 nm and high-speed response of 120 MHz are realized.。特性没有连字符：High sensitivity in infrared region: 0.37 A/W (λ=1060 nm)、High-speed response: fc=120 MHz (VR=100 V)、Low capacitance: Ct=6.5 pF (VR=100 V)、Large photosensitive area: ϕ3 mm、High reliability: TO-5 metal package。λ 是 U+03BB。ϕ 是 U+03D5。产品页把 ϕ 写成 φ，φ 是 U+03C6。应用写 Fiber laser detection、YAG laser detection、Analytical instrument, etc.。产品页没有应用栏。结构表感光面积 ϕ3 mm。封装 TO-5。窗材料 Borosilicate glass。产品页封装写 Metal，封装类别写 TO-5。反向电压 150 V，符号写成 VR，没有写 max。工作温度 -40 to +100 °C，贮存温度 -55 to +125 °C，° 是 U+00B0，条件写 No dew condensation*1。注 *1 写成 *1:，冒号后面是 U+0007，下一行写 When。Note 写成 Note:，冒号后面是 U+0007，再写 Exceeding。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。光谱范围典型 360 to 1120 nm。峰值典型 940 nm。光灵敏度条件 λ=1060 nm，最小 0.32 A/W、典型 0.37 A/W。短路电流条件 2856 K, 100 lx，最小 6.9 µA、典型 7.6 µA，µ 是 U+00B5。暗电流条件 VR=100 V，典型 0.3 nA、最大 10 nA。截止频率条件分成两行：VR=100 V, RL=50 Ω，Ω 是 U+2126，下一行写 λ=1060 nm，典型 120 MHz。终端电容条件 VR=100 V, f=10 kHz，典型 6.5 pF。没有上升时间，也没有噪声等效功率。光谱图号 KPINB0471EA，条件 (Typ. Ta=25 °C)。温度特性图号 KPINB0472EA，条件只写 (Typ.)。暗电流图号 KPINB0473EA，条件 (Typ. Ta=25 °C)。终端电容图号 KPINB0474EA，条件 (Typ. Ta=25 °C)。频率特性图号 KPINB0475EA，条件写成 (Typ. Ta=25 °C, λ=1060 nm, RL=50 Ω, VR=100 V)，这里的 Ω 是 U+03A9。外形图题写 Dimensional outline (unit: mm)，outline 是单数。图号 KPINA0131EA。图上写 ɸ9.15 ± 0.2、ɸ8.1 ± 0.1、ɸ5.9 ± 0.1、Photosensitive area、ɸ3.0、Photosensitive surface、Glass、4.2 ± 0.2、2.5、0.4 max.、(20)、ɸ0.45 Lead、ɸ5.08 ± 0.25、ɸ1.5 max.、Case。ɸ 是 U+0278。± 是 U+00B1。感光面中心对管帽中心写成 -0.3≤X≤+0.3 和 -0.3≤Y≤+0.3，≤ 是 U+2264。窗玻璃那句写 The glass window may extend a maximum of 0.15 mm above the upper surface of the cap。焊接标题写 Recommended soldering condition，condition 是单数。项目符号是 ∙，∙ 是 U+2219。写 Solder temperature: 260 °C max. (10 s or less, once)。焊接注写成 Note: When，这里没有 U+0007。相关信息的项目符号也是 ∙。手册写 Precautions，下一行写 Notice 和 Precautions / Metal, ceramic, plastic package products。产品页写成 Precautions / Metal, Ceramic, Plastic products。手册写 Catalogs，下一行写 Technical note / Si photodiodes。产品页写 Selection guide 和 Technical note / Si photodiodes。手册相关信息地址写成 www.hamamatsu.com/sp/ssd/doc_en.html。末页写 Information described in this material is current as of June 2026.，June 后面没有逗号。目录号和日期分成两行，写 Cat. No. KPIN1098E01 和 Jun. 2026 DN。末页写 Created in Japan。末页没有印 Solid State Division，也没有印地址。记为约 2026 年 6 月。`;

const s6931Measure =
  "规格表没有类型，没有截止频率，没有窗材料，也没有噪声等效功率。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Photosensitivity:λ=λp，λ 是 U+03BB，冒号后面没有空格，Dark current: V<sub>R</sub>=1 V，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，unless otherwise noted。测量条件没有写上升时间。";

const s6931SheetLead =
  `手册仍是 ${s2833Sheet}。特性把 S6931-01 和 S4797-01 写成 Visible to near IR range (Suppressed IR sensitivity type)。结构表第二行是 S6931-01，外形 (2)，感光面积 2.4 × 2.8 mm，有效感光面积 6.6 mm2。外形图题写 (2) S6931-01, S2833-04。图号 KSPDA0184EB。DIP type 印在 S6931-01 和 S4797-01 中间。S5627-01、S4797-01、S2833 和 S4011-06DS 已经单独成页。末页仍是 January 2023，Cat. No. KSPD1025E10 Jan. 2023 DN。记为约 2023 年 1 月。`;

const s4797SheetLead =
  `手册 ${s2833Sheet}。文件名是 s5627-01_etc_kspd1025e.pdf。目录号 KSPD1025E10。pdf 信息里的 Title 是 Si photodiodes S5627-01, S4797-01, S2388-01, etc.。封面可见文本先写 Si photodiodes，再写 S5627-01、S4797-01、S2833-01 etc.，没有写 S2388-01，也没有写 S4011-06DS。副题是一行：Photodiodes molded into clear plastic packages。产品页二级标题没有写 Si，把 Photodiodes 写成 Photodiode，把 packages 写成 package，Photodiode 的 P 是大写。正文写 These are Si photodiodes molded into clear plastic packages. Two types are available with sensitivity in the visible range and in the visible to near IR range. Two photosensitive areas of 1.3 × 1.3 mm and 2.4 × 2.8 mm are also available. The S5627-01 provides a spectral response characteristic similar to the visible range sensitivity without using visual-compensated filters.。visual-compensated 在行末拆开，写成 visual-compen- 再接 sated。特性行首是 U+0007：S5627-01: Visible range (Filterless type)、S4797-01, S6931-01: Visible to near IR range，下一行写 (Suppressed IR sensitivity type)、S2833-01, S4011-06DS: Visible to near IR range。没有写 S2833-04。应用写 Exposure meters、Illuminometers、Stroboscope light control、Copier、Display light control、Optical switches, etc.。Illuminometers 这一行行首是 U+0007。产品页没有应用栏。结构表按 S5627-01、S6931-01、S4797-01、S2833-04、S2833-01、S4011-06DS 排。外形号依次是 (1)、(2)、(3)、(2)、(4)、(5)。感光面积依次是 1.3 × 1.3、2.4 × 2.8、1.3 × 1.3、2.4 × 2.8、2.4 × 2.8、1.3 × 1.3 mm。有效感光面积依次是 1.6、6.6、1.6、6.6、6.6、1.6 mm2。S4797-01 是第三行，外形 (3)，感光面积 1.3 × 1.3 mm，有效感光面积 1.6 mm2。DIP type 印在 S6931-01 和 S4797-01 中间。Surface mount type 印在 S2833-01 和 S4011-06DS 中间。反向电压 10 V、工作温度 -25 to +85 °C、贮存温度 -40 to +100 °C 印在六只中间，° 是 U+00B0。S5627-01、S6931-01、S2833-01、S2833-04 和 S4011-06DS 是别的前缀。S2833 和 S4011-06DS 已经单独成页。注 *1 写成 *1: N，下一行 o 前面是 U+0007，接 dew condensation。Note 的 Exceeding 前面是 U+0007。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。光谱范围分成三组：320 to 840、320 to 1000、320 to 1100。峰值栏里有 540、720 和 960。产品页把这一只写成 320 to 1000 nm、峰值 720 nm、光灵敏度 0.4 A/W。手册没有把这三格单独印成一行标题。外形图题写 (3) S4797-01。图上写 4.1 ± 0.2，旁边写 (Including burr)，并写 5.2 ± 0.2、10°、0.25、5° 和 7.5 ± 5°。± 是 U+00B1。图上写 Photosensitive area 和 Photosensitive surface。产品页外形图文件名是 KSPDA0121EC.svg。手册文本层写出 KSPDA0121EC，出现两次。末页写 Information described in this material is current as of January 2023。最后一行写 Cat. No. KSPD1025E10 Jan. 2023 DN。末页没有写 Created in Japan，改印销售地址，地址写 Higashi-ku。记为约 2023 年 1 月。`;

export const siPhotodiodeProducts = [
  {
    id: "s15152",
    date: "2026-03",
    companyId: "hamamatsu",
    category: "product",
    title: "S15152：滨松表面贴装高速 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册目录号 KPIN1099E03，页脚写 Mar. 2026 DN，并写 Information described in this material is current as of March 2026，记为约 2026 年 3 月。索引 newState 是 true。同一份手册还列出 S15173。",
    applications: [],
    technologies: [],
    models: [
      page("S15152", "2026-03", part("S15152"), [
        "产品页没有写发布日期。一级标题写 S15152。页面标题写 Si PIN photodiode S15152。二级标题写 Surface mountable,   high-speed response Si PIN photodiode，逗号后面有三个空格。正文写 The S15152 is a Si PIN photodiode sealed in a surface mountable chip carrier package。后面写 It can be mounted using solder reflow, which facilitates automation，以及 suitable for FSO (free space optics) and other applications that require a wide field of view，还有 measurements and analysis。特性三条前面都有连字符：Surface mount type、Compatible with lead-free solder reflow、High sensitivity, high-speed response。产品页没有写应用栏。下载标 462 KB/PDF。",
        "规格表感光面积 5.0 × 5.0 mm，封装 Glass epoxy，封装类别 Surface mount type，冷却 Non-cooled，反向电压最大 30 V。光谱范围 380 to 1100 nm。峰值 960 nm，光灵敏度典型 0.69 A/W，暗电流最大 5000 pA，截止频率典型 20 MHz，终端电容典型 43 pF，噪声等效功率典型 1.7 × 10<sup>-14</sup> W/Hz<sup>1/2</sup>。测量条件写 Ta=25 ℃，Typ.，Photosensitivity: λ=960 nm，Dark current: VR=10 V，Cutoff frequency: VR=10 V, RL=50 Ω，Terminal capacitance: VR=10 V, f=10 kHz，NEP: VR=10 V, λ=λp，unless otherwise noted。产品页没有列出上升时间。光谱图文件是 kpinb0476.svg，资源名 KPINB0476.svg。外形标题写 Dimensional outline (unit: mm)，图文件是 kpina0132.svg，资源名 KPINA0132.svg。" +
          docs,
        `${indexIntro}这一行 newState 是 true。productName 写 Si PIN photodiode。productExp 与二级标题相同，逗号后面同样是三个空格。thumbAlt 是 null。类型的值是 --。感光面积的值写成 5.0 × 5.0，显示写成 5.0 × 5.0 mm。光谱范围的值写成 380 to 1100，显示才补上 nm。光灵敏度 0.69 A/W。暗电流 5000 pA。上升时间是 --。截止频率 20 MHz。终端电容 43 pF。噪声等效功率的值写成 1.7 × 10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装的值写成 Glass，显示写成 Glass epoxy。封装类别的值写成 Surface mount，显示写成 Surface mount type。冷却 Non-cooled。手册标 462 KB。索引地址 ${index}。`,
        `手册 ${sheet}。目录号 KPIN1099E03，页脚写 Mar. 2026 DN，并写 current as of March 2026。同一份手册列出 S15152 和 S15173。引言把产品页的 The S15152 is 写成 The S15152 and S15173 are，把 It can be mounted 写成 They can be mounted，后面仍写 it is suitable，再写 they can be used。特性没有连字符。结构表感光面积写成 5 × 5 mm，封装 Glass epoxy，窗口材料 Silicone resin。绝对最大额定值反向电压 30 V，功耗 50 mW，工作温度 -40 to +100 °C，贮存温度 -40 to +125 °C，焊接温度 260 (3 times)。注 *1 写 No dew condensation。注 *2 写 JEDEC J-STD-020 MSL 3 (S15152)，并写 see P.7。电特性表光灵敏度在 λp 为 0.69 A/W，另有 λ=660 nm 0.47 A/W、λ=780 nm 0.57 A/W、λ=830 nm 0.61 A/W。暗电流典型 0.2 nA、最大 5 nA，条件 VR=10 V。暗电流温度系数 1.15 times/°C。截止频率 20 MHz，条件 RL=50 Ω, VR=10 V。终端电容 43 pF，条件 f=10 kHz, VR=10 V。噪声等效功率 1.7 × 10<sup>-14</sup> W/Hz<sup>1/2</sup>。光谱图号 KPINB0476EA。温度特性图号 KPINB0482JA，产品页没有这张图。暗电流对反向电压图号 KPINB0477EA。终端电容对反向电压图号 KPINB0478EA，条件写成 f=1 MHz，电特性表写的是 f=10 kHz。外形图号 KPINA0132EB，产品页资源名没有 EB。外形把 Tolerance 写成 Torelance。推荐焊盘图号 KPSDC0104EB。卷带包装 500 pcs/reel，带宽 16 mm。开封后贮存 168 hours。` +
          `${guide}第 23 页把 S15152 放在 High-speed response Si PIN photodiodes，说明写 chip carrier package suitable for surface mounting and allowed solder reflow mounting。封装写成 Plastic。截止频率 20 MHz，感光面积 5 × 5 mm，光谱范围 380 to 1100 nm，λ=960 nm 光灵敏度 0.69 A/W。终端电容栏的表头写 f=1 MHz，格子写成 43(f=10 kHz)。光谱图号 KPINB0480EA，同一张图还写 S5106、S5107、S7509 和 S7510。` +
          placePin,
      ]),
    ],
  },
  {
    id: "s15173",
    date: "2026-03",
    companyId: "hamamatsu",
    category: "product",
    title: "S15173：滨松表面贴装高速 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。与 S15152 共用 KPIN1099E03，页脚写 Mar. 2026 DN，并写 current as of March 2026，记为约 2026 年 3 月。索引 newState 是 true。选型指南没有列出这一型号。",
    applications: [],
    technologies: [],
    models: [
      page("S15173", "2026-03", part("S15173"), [
        "产品页没有写发布日期。一级标题写 S15173。页面标题写 Si PIN photodiode S15173。二级标题同样写 Surface mountable,   high-speed response Si PIN photodiode，逗号后面有三个空格。正文把 S15152 换成 S15173，其余句子相同，包括 FSO (free space optics) 和 wide field of view。特性三条与 S15152 相同，前面都有连字符。产品页没有写应用栏。下载标 462 KB/PDF。光谱图和手册都与 S15152 相同。",
        "规格表感光面积 10 × 10 mm，封装 Glass epoxy，封装类别 Surface mount type，冷却 Non-cooled，反向电压最大 30 V。光谱范围 380 to 1100 nm。峰值 960 nm，光灵敏度典型 0.69 A/W，暗电流最大 10000 pA，截止频率典型 20 MHz，终端电容典型 155 pF，噪声等效功率典型 2.9 × 10<sup>-14</sup> W/Hz<sup>1/2</sup>。测量条件与 S15152 相同，光灵敏度条件是 λ=960 nm，终端电容条件是 VR=10 V, f=10 kHz。外形图文件是 kpina0133.svg，资源名 KPINA0133.svg。" +
          docs,
        `${indexIntro}这一行 newState 是 true。productName 写 Si PIN photodiode。productExp 与二级标题相同。thumbAlt 是 null。类型的值是 --。感光面积的值写成 10 × 10，显示写成 10 × 10 mm。暗电流 10000 pA。上升时间是 --。截止频率 20 MHz。终端电容 155 pF。噪声等效功率的值写成 2.9 × 10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装的值写成 Glass，显示写成 Glass epoxy。封装类别的值写成 Surface mount，显示写成 Surface mount type。手册标 462 KB。`,
        `手册仍是 ${sheet}，记为约 2026 年 3 月。结构表感光面积写成 10 × 10 mm，封装 Glass epoxy，窗口材料 Silicone resin。暗电流典型 0.5 nA、最大 10 nA，条件 VR=10 V。终端电容 155 pF。噪声等效功率 2.9 × 10<sup>-14</sup> W/Hz<sup>1/2</sup>。光灵敏度与 S15152 同一列，λp 为 0.69 A/W。注 *2 把这一型号写成 JEDEC J-STD-020 MSL4，MSL 和 4 之间没有空格。暗电流对反向电压图号 KPINB0483EA。终端电容对反向电压图号 KPINB0484EA，条件同样写成 f=1 MHz。外形图号 KPINA0133EA，产品页资源名没有 EA，同样把 Tolerance 写成 Torelance。推荐焊盘图号 KPSDC0109EA。卷带包装 100 pcs/reel，带宽 24 mm。开封后贮存 72 hours。` +
          `${guide}高速表面贴装这一节列出 S15152，没有列出 S15173。` +
          placePin,
      ]),
    ],
  },
  {
    id: "s16495",
    date: "2026-10",
    companyId: "hamamatsu",
    category: "product",
    title: "S16495：滨松 310 nm 单色滤光 Si 光电二极管",
    summary:
      "产品页没有写发布日期。手册目录号 KSPD1096E02，页脚写 Oct. 2026 DN，并写 Information described in this material is current as of October 2026，记为约 2026 年 10 月。索引 newState 是 true。产品页和索引把光灵敏度写成 0.13 A/W，手册和选型指南写成 13 mA/W。",
    applications: [],
    technologies: [],
    models: [
      page("S16495", "2026-10", part("S16495"), [
        "产品页没有写发布日期。一级标题写 S16495。页面标题写 Si photodiode S16495。二级标题写 Photodiode with a filter for monochromatic light (310 nm) detection。正文没有写出型号，写 This is a compact, surface-mount type photodiode with a center wavelength sensitivity at 310 nm, including a band-pass filter。下一句写 The spectral response half width (FWHM) is extremely narrow, allowing accurate photometry with little stray light。特性第一条连字符后面是不换行空格，写 With monochromatic light filter。后两条连字符后面是普通空格：Surface mount type、Compact and thin leadless ceramic package。产品页没有写应用栏。下载标 395 KB/PDF。",
        "规格表感光面积 1.1 × 1.1 mm，封装 Ceramic，封装类别 Surface mount type，冷却 Non-cooled，反向电压最大 5 V。光谱范围 304 to 316 nm。峰值 310 nm，光灵敏度典型 0.13 A/W，暗电流最大 10 pA，上升时间典型 0.1 μs，终端电容典型 25 pF。规格表没有截止频率，也没有噪声等效功率。测量条件写 Ta=25 ℃，Typ.，Photosensitivity: λ=λp，Dark current: 10 mV，Terminal capacitance: VR=0 V, f=10 kHz，unless otherwise noted。暗电流条件没有写出 VR=。光谱图文件是 kspdb0454.svg，资源名 KSPDB0454.svg。外形图文件是 kspda0235.svg，资源名 KSPDA0235.svg。" +
          docs,
        `${indexIntro}这一行 newState 是 true。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 是 null。类型的值是 --。感光面积的值写成 1.1 × 1.1，显示写成 1.1 × 1.1 mm。光谱范围的值写成 304 to 316，显示才补上 nm。光灵敏度 0.13 A/W。暗电流 10 pA。上升时间的值写成 0.1，显示写成 0.1 μs。截止频率是 --。终端电容 25 pF。噪声等效功率是 --。封装的值和显示都是 Ceramic。封装类别的值写成 Surface mount，显示写成 Surface mount type。手册标 395 KB。`,
        `手册 https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/s16495_kspd1096e.pdf。目录号 KSPD1096E02，页脚写 Oct. 2026 DN，并写 current as of October 2026。手册标题先写 Si photodiode，再把二级标题拆成两行，型号写在下面。特性没有连字符。中心波长最小 304 nm、典型 310 nm、最大 316 nm。半宽最小 10 nm、典型 15 nm、最大 20 nm。光灵敏度条件 λ=310 nm，最小 7 mA/W、典型 13 mA/W。产品页和索引写成 0.13 A/W。暗电流典型 1 pA、最大 10 pA，条件 VR=10 mV。暗电流温度系数 1.12 times/°C。上升时间条件 VR=0 V, RL=1 kΩ，10% to 90%，典型 0.1 µs。终端电容典型 25 pF、最大 35 pF，条件 VR=0 V, f=10 kHz。绝对最大反向电压 5 V。工作温度 -25 to +85 °C，贮存温度 -40 to +100 °C，条件都写 No dew condensation。焊接温度 260 (3 times)。注 *2 写 JEDEC J-STD-020 MSL 3, see P.3。光谱图号 KSPDB0454EA。另有暗电流图 KSPDB0456EA 和终端电容图 KSPDB0457EA，产品页没有这两张图。外形图号 KSPDA0235EA，写 Tolerance unless otherwise noted: ±0.1，并写 Photosensitive area 1.1 × 1.1。推荐焊盘图号 KPINC0041EA。开封后在 30 °C 以下、湿度 60 % 以下于 168 hours 内回流焊，百分号前面有空格。文末写 Precautions against UV light exposure。相关信息把页面的 Catalogs / Technical notes 写成 Catalog，把 Technical note / Si photodiodes 写成 Technical note / Si photodiode。` +
          `${guide}第 38 页标题写 For monochromatic light detection，说明写 This photosensor uses an interference filter and has high sensitivity only to monochromatic light。这一行中心波长 310 nm，半宽 15 nm，光灵敏度 13 mA/W，暗电流最大 10 pA，条件 VR=10 mV，感光面积 1.1 × 1.1 mm，封装 Ceramic。星号写 Refer to “Precautions against UV light exposure (P.45) ”。指南没有把光灵敏度写成 0.13 A/W。` +
          placeFilter,
      ]),
    ],
  },
  {
    id: "s1223",
    date: "2013-02",
    companyId: "hamamatsu",
    category: "product",
    title: "S1223：滨松可见到近红外精密测光 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。两只共用这一页。手册文件名是 s1223_series_kpin1050e.pdf。可见文本第一行写 Si PIN photodiodes，pdf 信息里的 Title 写 Si PIN photodiode S1223 series。末页写 Information described in this material is current as of February, 2013，February 后面有逗号。最后一行写 Cat. No. KPIN1050E02 Feb. 2013 DN，记为约 2013 年 2 月。索引 newState 都是 false，是第 4 行和第 5 行。",
    applications: [],
    technologies: [],
    models: [
      page("S1223", "2013-02", part("S1223"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。一级标题写 S1223。页面标题和 og:title 都写 Si PIN photodiode S1223 | Hamamatsu Photonics，竖线前面是一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 都写 Features- High sensitivity in visible to near infrared range- High reliability- High-speed response: fc=30 MHz- Low capacitance。Features 和连字符之间没有空格，连字符后面是一个空格。二级标题写 For visible to near IR, precision photometry，是一行。二级标题下面是一个只含不换行空格的 p，U+00A0。没有正文段。特性四条写在同一个 p 里，Features 是粗体，后面是 br。每条另起一行，行首是连字符，后面是一个普通空格：High sensitivity in visible to near infrared range、High reliability、High-speed response: fc=30 MHz、Low capacitance。产品页没有写应用栏。下载标 613 KB/PDF。主图文件名是 k_s1226-5bk_s1336-5bk_pp_xx.jpg，文件名写的是 S1226 和 S1336。alt 写 Si photodiode product photo。相关产品只列 Si PIN photodiode S1223-01。alt 同样写 Si photodiode product photo，文件名是 k_s1226-44bk_s1336-44bk_pp_xx.jpg。面包屑里的 Si photodiodes 末尾没有空格。",
        "规格表没有类型。感光面积 2.4 × 2.8 mm，× 是 U+00D7，两边有空格。封装 Metal。封装类别的表头写成 Package category，c 是小写，值是 TO-5。冷却 Non-cooled。反向电压最大 30 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.52 A/W。暗电流最大 10000 pA。截止频率典型 30 MHz。终端电容典型 10 pF。噪声等效功率典型 9.4×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。规格表没有上升时间，没有窗材料，也没有有效感光面积。测量条件写成一行：Ta=25 ℃，℃ 是 U+2103，Typ.，Photosensitivity: λ=780 nm，Dark current: V<sub>R</sub>=20 V，Cutoff frequency: V<sub>R</sub>=20 V，Terminal capacitance: V<sub>R</sub>=20 V, f=1 MHz，Noise equivalent power: V<sub>R</sub>=20 V, λ=λp，unless otherwise noted。λ 是 U+03BB。光谱图是 jpeg，文件名 k_s1223_sr_xx,0.jpg，资源名同一文件。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。地址里的文件名是 kspda0196eb.svg。data-asset 写成 KSPDA0196EB.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。" +
          s1223Docs,
        `${indexIntro}这一行是第 4 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 For visible to near IR, precision photometry，与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-5bk_s1336-5bk_pp_xx.jpg。typeNameSort 写成 S01223。类型的值和显示都写成 --。感光面积的值写成 2.4 × 2.8，显示写成 2.4 × 2.8 mm。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.52 A/W。暗电流 10000 pA。上升时间是 --。截止频率 30 MHz。终端电容 10 pF。噪声等效功率的值写成 9.4×10<sup>-15</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装的值和显示都写成 Metal。封装类别的值和显示都写成 TO-5。冷却的值和显示都写成 Non-cooled。手册标 613 KB。索引地址 ${index}。S1223-01 放在同一页。`,
        `手册 ${s1223Sheet}。文件名是 s1223_series_kpin1050e.pdf。目录号 KPIN1050E02。第 1 页页脚写 www.hamamatsu.com 和页码 1。末页写 Information described in this material is current as of February, 2013，February 后面有逗号，2013 后面有句号。最后一行写 Cat. No. KPIN1050E02 Feb. 2013 DN。页码 3 在上一行。末页没有写 Created in Japan，改印销售地址。记为约 2013 年 2 月。封面可见文本写 Si PIN photodiodes，型号写 S1223 series。副题写 For visible to near IR, precision photometry。特性没有连字符。高速这一条下面再分两行：S1223: fc=30 MHz，S1223-01: fc=20 MHz。产品页把 fc=30 MHz 接在 High-speed response 后面。应用写 Optical measurement equipment 和 Analytical equipment, etc.。产品页没有应用栏。结构表这一只外形 (1)，窗材料 Borosilicate glass，封装 TO-5。感光面积 2.4 × 2.8 mm。有效感光面积 6.6，单位写成 mm，2 是单独一个字，位置比 mm 高一点，不是上标字符。产品页规格表没有窗材料，也没有有效感光面积。绝对最大反向电压 30 V，两只共用。功耗 100 mW。工作温度 -40 to +100 °C，贮存温度 -55 to +125 °C，° 是 U+00B0。Note 写 Exceeding the absolute maximum ratings even momentarily may cause a drop in product quality. Always be sure to use the product within the absolute maximum ratings。电特性表头写 Electrical and optical characteristics (Ta=25 °C)。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度在 λ=λp 为 0.6 A/W，λ=660 nm 为 0.45 A/W，λ=780 nm 为 0.52 A/W，λ=830 nm 为 0.54 A/W。产品页和索引只写 0.52 A/W，测量条件写的是 λ=780 nm。短路电流条件 100 lx，最小 5 μA、典型 6.3 μA，μ 是 U+03BC。暗电流条件 VR=20 V，典型 0.1 nA、最大 10 nA。产品页写成最大 10000 pA。暗电流温度系数 1.15 times/°C。截止频率 30 MHz，条件 VR=20 V, -3 dB。产品页测量条件没有写 -3 dB。终端电容 10 pF，条件 VR=20 V, f=1 MHz。噪声等效功率 9.4 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边有空格，-15 是单独一个抬高的词。产品页写成 9.4×10<sup>-15</sup>，× 两边没有空格。光谱图号 KPINB0143EB，条件 (Typ. Ta=25 °C)。另有光灵敏度温度特性图 KPINB0144EB，条件 (Typ.)，暗电流图 KPINB0145EA，条件 (Typ. Ta=25 °C)，终端电容图 KPINB0146EA，条件 (Typ. Ta=25 °C, f=1 MHz)。产品页只放了光谱 jpeg 和外形图。外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。这一只是 (1) S1223，图号 KSPDA0196EB。图上有 5.9 ± 0.1、8.1 ± 0.1、9.1 ± 0.2、4.1 ± 0.2、2.8、20、0.45 和 5.08 ± 0.2，± 是 U+00B1。感光面写 2.4 × 2.8。图上写 Window、Glass、Photosensitive area、Photosensitive surface、Lead、Y 和 X。感光面中心对管帽中心写成一个词 -0.3≤X≤+0.3，下一行 -0.3≤Y≤+0.3，≤ 是 U+2264。并写 Connected to case。窗玻璃那句写 The glass window may extend a maximum of 0.2 mm above the upper surface of the cap。` +
          `${guide}第 19 页标题写 High-speed response Si PIN photodiodes。截止频率这一节写 10 MHz to less than 100 MHz。这一行感光面积 2.4 × 2.8，截止频率 30，下面一行写 (VR=20 V)，终端电容 10，下面一行写 (VR=20 V)。0.45 和 0.52 印在这一行和 S1223-01 中间，落在 λ=660 nm 和 λ=780 nm 两列。封装 TO-5 印在 S1223-01 那一行。光谱图号 KPINB0143EC，手册图号是 KPINB0143EB。页脚页码写 19 / 46。同一页还有 S5821、S9119-01、S3071、S3072 和 S12271，是别的前缀，没有放进这一页。` +
          placeS1223,
      ]),
      page("S1223-01", "2013-02", part("S1223-01"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。一级标题写 S1223-01。页面标题和 og:title 都写 Si PIN photodiode S1223-01 | Hamamatsu Photonics，竖线前面是一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 与 S1223 相同，只把 fc=30 MHz 换成 fc=20 MHz。二级标题与 S1223 相同。二级标题下面同样是一个只含不换行空格的 p。特性四条的连字符后面都是普通空格，高速这一条写 High-speed response: fc=20 MHz。产品页没有写应用栏。下载标 613 KB/PDF。主图文件名是 k_s1226-44bk_s1336-44bk_pp_xx.jpg。alt 写 Si photodiode product photo。相关产品只列 Si PIN photodiode S1223。alt 同样写 Si photodiode product photo，文件名是 k_s1226-5bk_s1336-5bk_pp_xx.jpg。面包屑里的 Si photodiodes 末尾没有空格。",
        "规格表没有类型。感光面积 3.6 × 3.6 mm。封装 Metal，封装类别 TO-5，表头同样是 Package category。冷却 Non-cooled。反向电压最大 30 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.52 A/W。暗电流最大 10000 pA。截止频率典型 20 MHz。终端电容典型 20 pF。噪声等效功率典型 1.3×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。规格表没有上升时间。测量条件与 S1223 相同，光灵敏度条件仍是 λ=780 nm。光谱图文件名仍是 k_s1223_sr_xx,0.jpg。外形图地址里的文件名是 kspda0193ec.svg。data-asset 写成 KSPDA0193EC.svg。目录名仍是 03_14_new_Product_Dimensional outline_svg。" +
          s1223Docs,
        `${indexIntro}这一行是第 5 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 For visible to near IR, precision photometry。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-44bk_s1336-44bk_pp_xx.jpg。typeNameSort 写成 S01223-0001。类型的值和显示都写成 --。感光面积的值写成 3.6 × 3.6，显示写成 3.6 × 3.6 mm。暗电流 10000 pA。上升时间是 --。截止频率 20 MHz。终端电容 20 pF。噪声等效功率的值写成 1.3×10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-5。冷却的值和显示都写成 Non-cooled。手册标 613 KB。`,
        `手册仍是 ${s1223Sheet}，记为约 2013 年 2 月。结构表这一只外形 (2)。窗材料、封装和光灵敏度与 S1223 共用。感光面积 3.6 × 3.6 mm。有效感光面积 13。短路电流最小 10 μA、典型 13 μA。暗电流典型 0.2 nA、最大 10 nA。产品页暗电流仍写成最大 10000 pA。截止频率 20 MHz。终端电容 20 pF。噪声等效功率 1.3 × 10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边有空格。外形图 (2) 图号 KSPDA0193EC。图上的尺寸与 (1) 同一套，另有 0.3。感光面写 3.6 × 3.6。感光面中心对管帽中心的文本层写成一个词 -0.6≤X≤0，0 前面没有加号。下一行写 -0.3≤Y≤+0.3。窗玻璃那句与 (1) 相同。` +
          `约 2025 年 9 月的选型指南第 19 页把这一行的感光面积写成 3.6 × 3.6，截止频率 20，终端电容 20，两处条件都写 (VR=20 V)。封装 TO-5 印在这一行。` +
          placeS1223,
      ]),
    ],
  },
  {
    id: "s1226",
    date: "2023-07",
    companyId: "hamamatsu",
    category: "product",
    title: "S1226：滨松紫外到可见精密测光 Si 光电二极管",
    summary:
      "产品页没有写发布日期。八只共用这一页。手册文件名是 s1226_series_kspd1034e.pdf。可见文本第一行写 Si photodiodes，pdf 信息里的 Title 写 Si photodiodes S1226 series。末页写 Information described in this material is current as of July 2023，July 后面没有逗号。最后一行写 Cat. No. KSPD1034E10 Jul. 2023 DN，记为约 2023 年 7 月。索引 newState 都是 false，是第 6 行到第 13 行。",
    applications: [],
    technologies: [],
    models: [
      page("S1226-5BK", "2023-07", part("S1226-5BK"), [
        s1226Page +
          "一级标题写 S1226-5BK。主图文件名是 k_s1226-5bk_s1336-5bk_pp_xx.jpg，文件名同时写 S1226 和 S1336。alt 写 Si photodiode product photo。相关产品列出 S1226-18BK、S1226-18BQ、S1226-44BK、S1226-44BQ、S1226-5BQ、S1226-8BK 和 S1226-8BQ。图注都写 Si photodiode 再加型号，alt 都写 Si photodiode product photo，文件名都带 s1336。相关产品没有列出 S1336。",
        "规格表感光面积 2.4 × 2.4 mm，× 是 U+00D7，两边有空格。封装 Metal。封装类别的表头写成 Package category，c 是小写，值是 TO-5。冷却 Non-cooled。反向电压最大 5 V。光谱范围 320 to 1000 nm。峰值 720 nm。光灵敏度典型 0.36 A/W。暗电流最大 5 pA。上升时间典型 0.5 μs，μ 是 U+03BC。终端电容典型 160 pF。噪声等效功率典型 2.5×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1226Measure +
          "光谱图是 jpeg，文件名 k_s1226-18bk_sr_xx,0.jpg，资源名同一文件，文件名写的是 S1226-18BK。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。地址里的文件名是 kspda0114ed.svg。data-asset 写成 KSPDA0114ED.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。" +
          s1226Docs,
        `${indexIntro}这一行是第 6 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-5bk_s1336-5bk_pp_xx.jpg。typeNameSort 写成 S01226-0005BK。类型的值和显示都写成 --。感光面积的值写成 2.4 × 2.4，显示写成 2.4 × 2.4 mm。光谱范围的值写成 320 to 1000，显示才补上 nm。光灵敏度 0.36 A/W。暗电流 5 pA。上升时间的值写成 0.5，显示写成 0.5 μs，μ 是 U+03BC。截止频率的值和显示都写成 --。终端电容 160 pF。噪声等效功率的值写成 2.5×10<sup>-15</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装的值和显示都写成 Metal。封装类别的值和显示都写成 TO-5。冷却的值和显示都写成 Non-cooled。手册标 723 KB。索引地址 ${index}。其余七只放在同一页。`,
        `手册 ${s1226Sheet}。文件名是 s1226_series_kspd1034e.pdf。目录号 KSPD1034E10。pdf 信息里的 Title 写 Si photodiodes S1226 series。封面可见文本先写 Si photodiodes，再写 S1226 series。副题分成两行，产品页把它合成一行，中间是分号。正文写 These Si photodiodes have suppressed IR sensitivity. They are suitable for low-light-level detection in analysis and the like.。特性没有连字符：Suppressed near IR sensitivity、High sensitivity in UV region (quartz glass type)、Low dark current、High reliability。产品页把第一条换成 High UV sensitivity: QE＝75 % (λ=200 nm)，八只产品页都这么写，包括窗是硼硅玻璃、光谱从 320 nm 起的型号。应用写 Analytical equipment 和 Optical measurement equipment, etc.。产品页没有应用栏。结构表这一只外形 (4)/K，窗材料 K=borosilicate glass，b 是小写，封装 TO-5。感光面积 2.4 × 2.4 mm。石英窗四只的型号后面标 *3，(3)/Q、(1)/Q、(5)/Q 和 (7)/Q。手册没有单独的 *3 注。注 *1 写 Window material, K=borosilicate glass, Q=quartz glass。注 *2 写了两次。第一次的 No 在 N 和 o 之间是 U+0007，后面写 dew condensation，并写温差结露可能造成特性变差。第二次仍标 *2，写 Refer to “Precautions against UV light exposure.”，引号是弯引号。Note 的 Exceeding 前面是 U+0007。绝对最大反向电压 5 V，八只共用。功耗栏没有。硼硅玻璃这四只工作温度 -40 to +100 °C，贮存温度 -55 to +125 °C，° 是 U+00B0。石英玻璃那四只工作温度 -20 to +60 °C，贮存温度 -55 to +80 °C。电特性表头写 Electrical and optical characteristics (Typ. Ta=25 °C, unless otherwise noted)。峰值 720 nm，λp 光灵敏度 0.36 A/W，八只共用。He-Ne 633 nm 为 0.34 A/W，也是共用。200 nm 这一列硼硅玻璃型号是横线。暗电流条件 VR=10 mV，这一只最大 5 pA，表里没有典型值。暗电流温度系数 1.12 times/°C，八只共用。上升时间 0.5 μs，手册 μ 是 U+00B5，条件 VR=0 V, RL=1 kΩ，Ω 是 U+2126。产品页上升时间用的 μ 是 U+03BC，测量条件没有写上升时间。终端电容 160 pF，条件 VR=0 V, f=10 kHz。分流电阻最小 2 GΩ、典型 20 GΩ，产品页没有这一栏。短路电流条件 100 lx，最小 2.2 µA、典型 2.9 µA，µ 是 U+00B5，产品页没有这一栏。噪声等效功率文本层写成 2.5 × 10-15，× 两边有空格，页面记成 2.5 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>。产品页写成 2.5×10<sup>-15</sup>，× 两边没有空格。光谱图号 KSPDB0106EA，条件 (Typ. Ta =25 °C)，图上分 S1226-BQ 和 S1226-BK。温度特性图号 KSPDB0030EA，条件 (Typ. )。暗电流对反向电压图号 KSPDB0108EC，条件 (Typ. Ta=25 °C)。产品页只放了光谱 jpeg 和外形图。外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。这一只是 (4) S1226-5BK，图号 KSPDA0114ED。同一页文本层另有一行 Dimensional outline (S1336-5BK, unit: mm)。S1336 是别的前缀，索引这一段没有它，没有放进这一页。图上感光面写 2.4 × 2.4。引线写成 0.45。感光面中心对管帽中心写成一个词 -0.3≤X≤+0.3，下一行 -0.3≤Y≤+0.3，≤ 是 U+2264。并写 Connected to case。窗玻璃那句写 The glass window may extend a maximum of 0.2 mm above the upper surface of the cap。` +
          `${guide}第 9 页标题写 Si photodiodes for precision photometry，小标题写 For UV to near IR range，类型写 IR sensitivity suppressed type。说明写 These Si photodiodes have suppressed sensitivity in the infrared range and are suitable for low-light-level detection in analysis and the like.。这一组 λ=720 nm 的 0.36 印在 S1226-5BK 和 S1226-44BQ 中间。λ=200 nm 这一列硼硅玻璃型号是横线，石英型号写 0.12，没有印手册里的最小 0.10。暗电流 5 pA，终端电容 160 pF，感光面积 2.4 × 2.4，封装 TO-5 印在 S1226-5BK 和 S1226-44BQ 中间。页脚页码写 9 / 46。光谱图号 KSPDB0423EB，图题方括号写 S1226-BQ, S1227-BQ。另一张图号 KSPDB0308EA，图题方括号写 S1226-BK, S1227-BR。手册图号是 KSPDB0106EA。星号写 Refer to “Precautions against UV light exposure (P.45).”。同一页还有 S1227 和 S2281-01，是别的前缀，没有放进这一页。` +
          placeS1226,
      ]),
      page("S1226-5BQ", "2023-07", part("S1226-5BQ"), [
        s1226Page +
          "一级标题写 S1226-5BQ。主图文件名是 k_s1226-5bq_s1336-5bq_pp_xx.jpg。alt 写 Si photodiode product photo。相关产品是另外七只 S1226。",
        "规格表感光面积 2.4 × 2.4 mm。封装 Metal，封装类别 TO-5，表头同样是 Package category。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1000 nm。峰值 720 nm。光灵敏度典型 0.36 A/W。暗电流最大 5 pA。上升时间典型 0.5 μs。终端电容典型 160 pF。噪声等效功率典型 2.5×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1226Measure +
          "光谱图文件名仍是 k_s1226-18bk_sr_xx,0.jpg。外形图 data-asset 写成 KSPDA0202EB,0.svg，逗号和 0 写在图号后面。目录名仍是 03_14_new_Product_Dimensional outline_svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 7 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-5bq_s1336-5bq_pp_xx.jpg。typeNameSort 写成 S01226-0005BQ。类型的值和显示都写成 --。感光面积的值写成 2.4 × 2.4，显示写成 2.4 × 2.4 mm。光谱范围的值写成 190 to 1000，显示才补上 nm。光灵敏度 0.36 A/W。暗电流 5 pA。上升时间的值写成 0.5，显示写成 0.5 μs。截止频率是 --。终端电容 160 pF。噪声等效功率的值写成 2.5×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-5。冷却 Non-cooled。手册标 723 KB。`,
        `手册仍是 ${s1226Sheet}，记为约 2023 年 7 月。结构表这一只外形 (3)/Q，窗材料 Q=quartz glass，封装 TO-5，型号后面标 *3。感光面积 2.4 × 2.4 mm。工作温度 -20 to +60 °C，贮存温度 -55 to +80 °C。200 nm 光灵敏度最小 0.10 A/W、典型 0.12 A/W。暗电流最大 5 pA。上升时间 0.5 μs。终端电容 160 pF。分流电阻最小 2 GΩ、典型 20 GΩ。短路电流最小 2.2 µA、典型 2.9 µA。噪声等效功率 2.5 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边有空格。外形图 (3) 图号 KSPDA0202EB。产品页资源名多了 ,0。图上感光面写 2.4 × 2.4。引线写成 0.45。感光面中心对管帽中心写成一个词 -0.3≤X≤+0.3，下一行 -0.3≤Y≤+0.3。窗玻璃那句相同。` +
          `约 2025 年 9 月的选型指南第 9 页把这一行的光谱范围写成 190 to 1000，λ=200 nm 写 0.12，暗电流 5 pA，终端电容 160 pF，感光面积 2.4 × 2.4。型号后面有星号。` +
          placeS1226,
      ]),
      page("S1226-8BK", "2023-07", part("S1226-8BK"), [
        s1226Page +
          "一级标题写 S1226-8BK。主图文件名是 k_s1226-8bk_s1336-8bk_pp_xx.jpg。alt 写 Si photodiode product photo。相关产品是另外七只 S1226。",
        "规格表感光面积 5.8 × 5.8 mm。封装 Metal，封装类别 TO-8。冷却 Non-cooled。反向电压最大 5 V。光谱范围 320 to 1000 nm。峰值 720 nm。光灵敏度典型 0.36 A/W。暗电流最大 20 pA。上升时间典型 2 μs。终端电容典型 1200 pF。噪声等效功率典型 5.0×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1226Measure +
          "光谱图文件名仍是 k_s1226-18bk_sr_xx,0.jpg。外形图地址里的文件名是 kspda0115ed.svg。data-asset 写成 KSPDA0115ED.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 8 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-8bk_s1336-8bk_pp_xx.jpg。typeNameSort 写成 S01226-0008BK。类型的值和显示都写成 --。感光面积的值写成 5.8 × 5.8，显示写成 5.8 × 5.8 mm。光谱范围的值写成 320 to 1000，显示才补上 nm。光灵敏度 0.36 A/W。暗电流 20 pA。上升时间的值写成 2，显示写成 2 μs。截止频率是 --。终端电容 1200 pF。噪声等效功率的值写成 5.0×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-8。冷却 Non-cooled。手册标 723 KB。`,
        `手册仍是 ${s1226Sheet}，记为约 2023 年 7 月。结构表这一只外形 (8)/K，窗材料硼硅玻璃，封装 TO-8。感光面积 5.8 × 5.8 mm。工作温度 -40 to +100 °C，贮存温度 -55 to +125 °C。200 nm 光灵敏度是横线。暗电流最大 20 pA。上升时间 2 μs。终端电容 1200 pF。分流电阻最小 0.5 GΩ、典型 5 GΩ。短路电流最小 12 µA、典型 16 µA。噪声等效功率 5.0 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边有空格。外形图 (8) 图号 KSPDA0115ED。图上感光面写 5.8 × 5.8。引线文本层写成四个 U+0121 再接 0.45。感光面中心对管帽中心写成一个词 -0.315≤X≤0.485，0.485 前面没有加号，下一行 -0.4≤Y≤+0.4。并写 Index mark ( 1.4)，左括号和 1.4 之间有空格。窗玻璃那句相同。` +
          `约 2025 年 9 月的选型指南第 9 页把这一行的光谱范围写成 320 to 1000，λ=200 nm 是横线，暗电流 20 pA，终端电容 1200 pF，感光面积 5.8 × 5.8，封装 TO-8 印在 S1226-8BQ 那一行。` +
          placeS1226,
      ]),
      page("S1226-8BQ", "2023-07", part("S1226-8BQ"), [
        s1226Page +
          "一级标题写 S1226-8BQ。主图文件名是 k_s1226-8bq_s1336-8bq_pp_xx.jpg。alt 写 Si photodiode product photo。相关产品是另外七只 S1226。",
        "规格表感光面积 5.8 × 5.8 mm。封装 Metal，封装类别 TO-8。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1000 nm。峰值 720 nm。光灵敏度典型 0.36 A/W。暗电流最大 20 pA。上升时间典型 2 μs。终端电容典型 1200 pF。噪声等效功率典型 5.0×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1226Measure +
          "光谱图文件名仍是 k_s1226-18bk_sr_xx,0.jpg。外形图 data-asset 写成 KSPDA0204EB.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 9 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-8bq_s1336-8bq_pp_xx.jpg。typeNameSort 写成 S01226-0008BQ。类型的值和显示都写成 --。感光面积的值写成 5.8 × 5.8，显示写成 5.8 × 5.8 mm。光谱范围的值写成 190 to 1000，显示才补上 nm。光灵敏度 0.36 A/W。暗电流 20 pA。上升时间的值写成 2，显示写成 2 μs。截止频率是 --。终端电容 1200 pF。噪声等效功率的值写成 5.0×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-8。冷却 Non-cooled。手册标 723 KB。`,
        `手册仍是 ${s1226Sheet}，记为约 2023 年 7 月。结构表这一只外形 (7)/Q，窗材料石英玻璃，封装 TO-8，型号后面标 *3。感光面积 5.8 × 5.8 mm。工作温度 -20 to +60 °C，贮存温度 -55 to +80 °C。200 nm 光灵敏度最小 0.10 A/W、典型 0.12 A/W。暗电流最大 20 pA。上升时间 2 μs。终端电容 1200 pF。分流电阻最小 0.5 GΩ、典型 5 GΩ。短路电流最小 12 µA、典型 16 µA。噪声等效功率 5.0 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>。外形图 (7) 图号 KSPDA0204EB。图上感光面写 5.8 × 5.8。引线文本层写成 U+0201 再接 0.45。感光面中心对管帽中心写成一个词 -0.315≤X≤+0.485，下一行 -0.4≤Y≤+0.4。并写 Index mark ( 1.4)，左括号和 1.4 之间有空格。窗玻璃那句相同。` +
          `约 2025 年 9 月的选型指南第 9 页把这一行的光谱范围写成 190 to 1000，λ=200 nm 写 0.12，暗电流 20 pA，终端电容 1200 pF，感光面积 5.8 × 5.8，封装 TO-8 印在这一行。型号后面有星号。` +
          placeS1226,
      ]),
      page("S1226-18BK", "2023-07", part("S1226-18BK"), [
        s1226Page +
          "一级标题写 S1226-18BK。主图文件名是 k_s1226-18bk_s1336-18bk_pp_xx.jpg。alt 写 Si photodiode product photo。相关产品是另外七只 S1226。",
        "规格表感光面积 1.1 × 1.1 mm。封装 Metal，封装类别 TO-18。冷却 Non-cooled。反向电压最大 5 V。光谱范围 320 to 1000 nm。峰值 720 nm。光灵敏度典型 0.36 A/W。暗电流最大 2 pA。上升时间典型 0.15 μs。终端电容典型 35 pF。噪声等效功率典型 1.6×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1226Measure +
          "光谱图文件名仍是 k_s1226-18bk_sr_xx,0.jpg，和这一只的型号相同。外形图 data-asset 写成 KSPDA0113EE.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 10 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-18bk_s1336-18bk_pp_xx.jpg。typeNameSort 写成 S01226-0018BK。类型的值和显示都写成 --。感光面积的值写成 1.1 × 1.1，显示写成 1.1 × 1.1 mm。光谱范围的值写成 320 to 1000，显示才补上 nm。光灵敏度 0.36 A/W。暗电流 2 pA。上升时间的值写成 0.15，显示写成 0.15 μs。截止频率是 --。终端电容 35 pF。噪声等效功率的值写成 1.6×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-18。冷却 Non-cooled。手册标 723 KB。`,
        `手册仍是 ${s1226Sheet}，记为约 2023 年 7 月。结构表这一只外形 (2)/K，窗材料硼硅玻璃，封装 TO-18。感光面积 1.1 × 1.1 mm。工作温度 -40 to +100 °C，贮存温度 -55 to +125 °C。200 nm 光灵敏度是横线。暗电流最大 2 pA。上升时间 0.15 μs。终端电容 35 pF。分流电阻最小 5 GΩ、典型 50 GΩ。短路电流最小 0.5 µA、典型 0.66 µA。噪声等效功率 1.6 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边有空格。外形图 (2) 图号 KSPDA0113EE。图上感光面写 1.1 × 1.1。引线文本层写成 U+0201 再接 0.45。窗高 3.0 ± 0.1，± 是 U+00B1。感光面中心对管帽中心写成一个词 -0.3≤X≤+0.3，下一行 -0.3≤Y≤+0.3。窗玻璃那句相同。` +
          `约 2025 年 9 月的选型指南第 9 页把这一行的光谱范围写成 320 to 1000，λ=200 nm 是横线，暗电流 2 pA，终端电容 35 pF，感光面积 1.1 × 1.1，封装 TO-18 印在这一行。` +
          placeS1226,
      ]),
      page("S1226-18BQ", "2023-07", part("S1226-18BQ"), [
        s1226Page +
          "一级标题写 S1226-18BQ。二级标题仍是 For UV to visible, precision photometry; suppressed near IR sensitivity。主图文件名是 k_s1226-18bq_s1336-18bq_pp_xx.jpg。alt 写 Si photodiode product photo。相关产品是另外七只 S1226。",
        "规格表感光面积 1.1 × 1.1 mm。封装 Metal，封装类别 TO-18。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1000 nm。峰值 720 nm。光灵敏度典型 0.36 A/W。暗电流最大 2 pA。上升时间典型 0.15 μs。终端电容典型 35 pF。噪声等效功率典型 1.6×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1226Measure +
          "光谱图文件名仍是 k_s1226-18bk_sr_xx,0.jpg。外形图 data-asset 写成 KSPDA0201E.svg，手册图号末尾的 C 没有写上。" +
          s1226Docs,
        `${indexIntro}这一行是第 11 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题不同，写 UV to Visible sensitivity, Supressed near IR sensitivity, low dark current, For spectrophotometer, analytical instruments, medical instruments.。Visible 的 V 是大写。Supressed 少了一个 p。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-18bq_s1336-18bq_pp_xx.jpg。typeNameSort 写成 S01226-0018BQ。类型的值和显示都写成 --。感光面积的值写成 1.1 × 1.1，显示写成 1.1 × 1.1 mm。光谱范围的值写成 190 to 1000，显示才补上 nm。光灵敏度 0.36 A/W。暗电流 2 pA。上升时间的值写成 0.15，显示写成 0.15 μs。截止频率是 --。终端电容 35 pF。噪声等效功率的值写成 1.6×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-18。冷却 Non-cooled。手册标 723 KB。`,
        `手册仍是 ${s1226Sheet}，记为约 2023 年 7 月。结构表这一只外形 (1)/Q，窗材料石英玻璃，封装 TO-18，型号后面标 *3。感光面积 1.1 × 1.1 mm。工作温度 -20 to +60 °C，贮存温度 -55 to +80 °C。200 nm 光灵敏度最小 0.10 A/W、典型 0.12 A/W。暗电流最大 2 pA。上升时间 0.15 μs。终端电容 35 pF。分流电阻最小 5 GΩ、典型 50 GΩ。短路电流最小 0.5 µA、典型 0.66 µA。噪声等效功率 1.6 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>。外形图 (1) 图号 KSPDA0201EC。产品页资源名写成 KSPDA0201E.svg。图上感光面写 1.1 × 1.1。引线文本层写成 U+0201 再接 0.45。窗高 3.0 ± 0.2。感光面中心对管帽中心的文本层写成 -0.3，中间是 U+001F，再写 X，再是 U+001F，再写 +0.3。下一行 Y 同样用 U+001F。右侧 (2) 用的是 ≤。窗玻璃那句相同。索引 productExp 里的 spectrophotometer、analytical instruments 和 medical instruments 没有出现在手册应用栏。手册应用仍是 Analytical equipment 和 Optical measurement equipment, etc.。` +
          `约 2025 年 9 月的选型指南第 9 页把这一行的光谱范围写成 190 to 1000，λ=200 nm 写 0.12，暗电流 2 pA，终端电容 35 pF，感光面积 1.1 × 1.1。型号后面有星号。封装 TO-18 印在 S1226-18BK 那一行。` +
          placeS1226,
      ]),
      page("S1226-44BK", "2023-07", part("S1226-44BK"), [
        s1226Page +
          "一级标题写 S1226-44BK。主图文件名是 k_s1226-44bk_s1336-44bk_pp_xx.jpg。alt 写 Si photodiode product photo。相关产品是另外七只 S1226。",
        "规格表感光面积 3.6 × 3.6 mm。封装 Metal，封装类别 TO-5。冷却 Non-cooled。反向电压最大 5 V。光谱范围 320 to 1000 nm。峰值 720 nm。光灵敏度典型 0.36 A/W。暗电流最大 10 pA。上升时间典型 1 μs。终端电容典型 500 pF。噪声等效功率典型 3.6×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1226Measure +
          "光谱图文件名仍是 k_s1226-18bk_sr_xx,0.jpg。外形图 data-asset 写成 KSPDA0195EC.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 12 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-44bk_s1336-44bk_pp_xx.jpg。typeNameSort 写成 S01226-0044BK。类型的值和显示都写成 --。感光面积的值写成 3.6 × 3.6，显示写成 3.6 × 3.6 mm。光谱范围的值写成 320 to 1000，显示才补上 nm。光灵敏度 0.36 A/W。暗电流 10 pA。上升时间的值写成 1，显示写成 1 μs。截止频率是 --。终端电容 500 pF。噪声等效功率的值写成 3.6×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-5。冷却 Non-cooled。手册标 723 KB。`,
        `手册仍是 ${s1226Sheet}，记为约 2023 年 7 月。结构表这一只外形 (6)/K，窗材料硼硅玻璃，封装 TO-5。感光面积 3.6 × 3.6 mm。工作温度 -40 to +100 °C，贮存温度 -55 to +125 °C。200 nm 光灵敏度是横线。暗电流最大 10 pA。上升时间 1 μs。终端电容 500 pF。分流电阻最小 1 GΩ、典型 10 GΩ。短路电流最小 4.4 µA、典型 5.9 µA。噪声等效功率 3.6 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边有空格。外形图 (6) 图号 KSPDA0195EC。图上感光面写 3.6 × 3.6，另有 0.3。引线写成 0.45。感光面中心对管帽中心写成一个词 -0.6≤X≤0，0 前面没有加号，下一行 -0.3≤Y≤+0.3。窗玻璃那句相同。` +
          `约 2025 年 9 月的选型指南第 9 页把这一行的光谱范围写成 320 to 1000，λ=200 nm 是横线，暗电流 10 pA，终端电容 500 pF，感光面积 3.6 × 3.6。封装 TO-5 印在 S1226-5BK 和 S1226-44BQ 中间，这一行在 S1226-44BQ 下面。` +
          placeS1226,
      ]),
      page("S1226-44BQ", "2023-07", part("S1226-44BQ"), [
        s1226Page +
          "一级标题写 S1226-44BQ。主图文件名是 k_s1226-44bq_s1336-44bq_pp_xx.jpg。alt 写 Si photodiode product photo。相关产品是另外七只 S1226。",
        "规格表感光面积 3.6 × 3.6 mm。封装 Metal，封装类别 TO-5。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1000 nm。峰值 720 nm。光灵敏度典型 0.36 A/W。暗电流最大 10 pA。上升时间典型 1 μs。终端电容典型 500 pF。噪声等效功率典型 3.6×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1226Measure +
          "光谱图文件名仍是 k_s1226-18bk_sr_xx,0.jpg。外形图 data-asset 写成 KSPDA0203EB.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 13 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-44bq_s1336-44bq_pp_xx.jpg。typeNameSort 写成 S01226-0044BQ。类型的值和显示都写成 --。感光面积的值写成 3.6 × 3.6，显示写成 3.6 × 3.6 mm。光谱范围的值写成 190 to 1000，显示才补上 nm。光灵敏度 0.36 A/W。暗电流 10 pA。上升时间的值写成 1，显示写成 1 μs。截止频率是 --。终端电容 500 pF。噪声等效功率的值写成 3.6×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-5。冷却 Non-cooled。手册标 723 KB。`,
        `手册仍是 ${s1226Sheet}，记为约 2023 年 7 月。结构表这一只外形 (5)/Q，窗材料石英玻璃，封装 TO-5，型号后面标 *3。感光面积 3.6 × 3.6 mm。工作温度 -20 to +60 °C，贮存温度 -55 to +80 °C。200 nm 光灵敏度最小 0.10 A/W、典型 0.12 A/W。暗电流最大 10 pA。上升时间 1 μs。终端电容 500 pF。分流电阻最小 1 GΩ、典型 10 GΩ。短路电流最小 4.4 µA、典型 5.9 µA。噪声等效功率 3.6 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>。外形图 (5) 图号 KSPDA0203EB。图上感光面写 3.6 × 3.6，另有 0.3。引线写成 0.45。感光面中心对管帽中心写成一个词 -0.6≤X≤0，0 前面没有加号，下一行 -0.3≤Y≤+0.3。窗玻璃那句相同。末页没有写 Created in Japan，改印销售地址。` +
          `约 2025 年 9 月的选型指南第 9 页把这一行的光谱范围写成 190 to 1000，λ=200 nm 写 0.12，暗电流 10 pA，终端电容 500 pF，感光面积 3.6 × 3.6。型号后面有星号。` +
          placeS1226,
      ]),
    ],
  },

  {
    id: "s1227",
    date: "2015-10",
    companyId: "hamamatsu",
    category: "product",
    title: "S1227：滨松紫外到可见精密测光 Si 光电二极管",
    summary:
      "产品页没有写发布日期。八只共用这一页。手册文件名是 s1227_series_kspd1036e.pdf。可见文本第一行写 Si photodiodes，pdf 信息里的 Title 是空的。末页写 Information described in this material is current as of October, 2015，October 后面有逗号。最后一行写 Cat. No. KSPD1036E07  Oct. 2015 DN，Oct 前面有两个空格，记为约 2015 年 10 月。索引 newState 都是 false，是第 14 行到第 21 行。",
    applications: [],
    technologies: [],
    models: [
      page("S1227-16BQ", "2015-10", part("S1227-16BQ"), [
        s1227Page +
          "一级标题写 S1227-16BQ。name=\"description\" 和 og:description 都写 Features- High UV sensitivity (quartz window type): QE＝75 % (λ=200 nm)- Suppressed IR sensitivity- Low dark current。＝ 是 U+FF1D，λ 是 U+03BB，百分号前面有空格。特性三条与这段相同。主图文件名是 k_s1227-16bq_s1337-16bq_pp_xx.jpg。",
        "规格表感光面积 5.9 × 1.1 mm，× 是 U+00D7，两边有空格。封装 Ceramic。封装类别 --。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1000 nm。峰值 720 nm。光灵敏度典型 0.36 A/W。暗电流最大 5 pA。上升时间典型 0.5 μs，μ 是 U+03BC。终端电容典型 170 pF。噪声等效功率典型 2.5×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1227Measure +
          "光谱图是 jpeg，文件名 k_s1227-1010bq_sr_xx,0.jpg，资源名同一文件，文件名写的是 S1227-1010BQ。目录名是 03_02_Characteristic Chart，Characteristic 和 Chart 之间有一个空格。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。地址里的文件名是 KSPDA0094EB.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。" +
          s1226Docs,
        `${indexIntro}这一行是第 14 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1227-16bq_s1337-16bq_pp_xx.jpg。typeNameSort 写成 S01227-0016BQ。类型的值和显示都写成 --。感光面积的值写成 5.9 × 1.1，显示写成 5.9 × 1.1 mm。光谱范围的值写成 190 to 1000，显示才补上 nm。光灵敏度 0.36 A/W。暗电流 5 pA。上升时间的值写成 0.5，显示写成 0.5 μs，μ 是 U+03BC。截止频率的值和显示都写成 --。终端电容 170 pF。噪声等效功率的值写成 2.5×10<sup>-15</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装的值和显示都写成 Ceramic。封装类别的值和显示都写成 --。冷却的值和显示都写成 Non-cooled。手册标 813 KB。索引地址 ${index}。其余七只放在同一页。`,
        s1227SheetLead +
          "结构表这一只外形尺寸 2.7 × 15 mm，窗材料 Quartz，型号后面标 *。感光面积 1.1 × 5.9 mm。产品页和索引写成 5.9 × 1.1 mm。有效感光面积 5.9，表头单位写成 mm2。暗电流最大 5 pA。上升时间 0.5 µs。终端电容 170 pF。分流电阻最小 2 GΩ、典型 20 GΩ。短路电流最小 2.0 µA、典型 3.2 µA。噪声等效功率 2.5 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>。外形图号 KSPDA0094EB，与产品页资源名相同。图上感光面写 1.1 × 5.9。孔写成 Hole (2 ×) 0.8。窗标 Quartz window。" +
          `${guide}第 9 页标题写 Si photodiodes for precision photometry，小标题写 For UV to near IR range，类型写 IR sensitivity suppressed type。这一行光谱范围 190 to 1000，λ=200 nm 写 0.12，没有印手册里的最小 0.10，λ=720 nm 写 0.36。型号后面有星号。终端电容 170 和感光面积 1.1 × 5.9 印在 S1227-16BQ 和 S1227-16BR 中间。暗电流 5 印在 S1227-16BR 和 S1227-33BQ 中间。封装 Ceramic 印在 S1227-33BR 和 S1227-66BQ 中间。页脚页码写 9 / 46。光谱图号 KSPDB0423EB，图题方括号写 S1226-BQ, S1227-BQ，方括号内侧各有两个 U+2005。另一张图号 KSPDB0308EA，图题方括号写 S1226-BK, S1227-BR。手册图号是 KSPDB0094EC 和 KSPDB0307EA。星号写 Refer to “Precautions against UV light exposure (P.45).”。同一页还有 S1226 和 S2281-01。S2281-01 那一行写 With BNC connector。它们是别的前缀，没有放进这一页。` +
          placeS1226,
      ]),
      page("S1227-16BR", "2015-10", part("S1227-16BR"), [
        s1227Page +
          "一级标题写 S1227-16BR。name=\"description\" 和 og:description 都写 Features- Resin potting type- Suppressed IR sensitivity- Low dark current。特性三条与这段相同，没有石英窗那条。主图文件名是 k_s1227-16br_s1337-16br_s12915-16r_pp.xx.jpg，pp 和 xx 之间是句点，不是下划线。",
        "规格表感光面积 5.9 × 1.1 mm。封装 Ceramic，封装类别 --。冷却 Non-cooled。反向电压最大 5 V。光谱范围 340 to 1000 nm。峰值 720 nm。光灵敏度典型 0.43 A/W。暗电流最大 5 pA。上升时间典型 0.5 μs。终端电容典型 170 pF。噪声等效功率典型 2.1×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1227Measure +
          "光谱图文件名是 KSPDB0307EA,0.jpg，逗号和 0 写在图号后面。外形图 data-asset 写成 KSPDA0095EB.svg。目录名仍是 03_14_new_Product_Dimensional outline_svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 15 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1227-16br_s1337-16br_s12915-16r_pp.xx.jpg，pp 和 xx 之间是句点。typeNameSort 写成 S01227-0016BR。类型的值和显示都写成 --。感光面积的值写成 5.9 × 1.1，显示写成 5.9 × 1.1 mm。光谱范围的值写成 340 to 1000，显示才补上 nm。光灵敏度 0.43 A/W。暗电流 5 pA。上升时间的值写成 0.5，显示写成 0.5 μs。截止频率是 --。终端电容 170 pF。噪声等效功率的值写成 2.1×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 813 KB。`,
        `手册仍是 ${s1227Sheet}，记为约 2015 年 10 月。结构表这一只窗材料 Resin potting，没有星号。外形尺寸和感光面积与 S1227-16BQ 共用，手册写成 1.1 × 5.9 mm。有效感光面积 5.9。200 nm 光灵敏度是横线。暗电流最大 5 pA。上升时间 0.5 µs。终端电容 170 pF。分流电阻最小 2 GΩ、典型 20 GΩ。短路电流最小 2.2 µA、典型 3.7 µA。噪声等效功率 2.1 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>。外形图号 KSPDA0095EB。图上感光面写 1.1 × 5.9。孔写成 Hole (2 ×) 0.8。树脂那句写 The resin potting may extend a maximum of 0.1 mm above the upper surface of the package。` +
          `约 2025 年 9 月的选型指南第 9 页把这一行的光谱范围写成 340 to 1000，λ=200 nm 是横线，λ=720 nm 写 0.43。型号后面没有星号。` +
          placeS1226,
      ]),
      page("S1227-33BQ", "2015-10", part("S1227-33BQ"), [
        s1227Page +
          "一级标题写 S1227-33BQ。说明和特性与 S1227-16BQ 相同，包括 QE＝75 %。主图文件名是 k_s1227-33bq_s1337-33bq_pp_xx.jpg。",
        "规格表感光面积 2.4 × 2.4 mm。封装 Ceramic，封装类别 --。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1000 nm。峰值 720 nm。光灵敏度典型 0.36 A/W。暗电流最大 5 pA。上升时间典型 0.5 μs。终端电容典型 160 pF。噪声等效功率典型 2.5×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1227Measure +
          "光谱图文件名仍是 k_s1227-1010bq_sr_xx,0.jpg。外形图 data-asset 写成 KSPDA0096EB.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 16 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1227-33bq_s1337-33bq_pp_xx.jpg。typeNameSort 写成 S01227-0033BQ。类型的值和显示都写成 --。感光面积的值写成 2.4 × 2.4，显示写成 2.4 × 2.4 mm。光谱范围的值写成 190 to 1000，显示才补上 nm。光灵敏度 0.36 A/W。暗电流 5 pA。上升时间的值写成 0.5，显示写成 0.5 μs。截止频率是 --。终端电容 160 pF。噪声等效功率的值写成 2.5×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 813 KB。`,
        `手册仍是 ${s1227Sheet}，记为约 2015 年 10 月。结构表这一只外形尺寸 6 × 7.6 mm，窗材料 Quartz，型号后面标 *。感光面积 2.4 × 2.4 mm。有效感光面积 5.7。200 nm 光灵敏度最小 0.10 A/W、典型 0.12 A/W。暗电流最大 5 pA。上升时间 0.5 µs。终端电容 160 pF。分流电阻最小 2 GΩ、典型 20 GΩ。短路电流最小 2.0 µA、典型 3.0 µA。噪声等效功率 2.5 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>。外形图号 KSPDA0096EB。图上感光面写 2.4 × 2.4。窗标 Quartz window。` +
          `约 2025 年 9 月的选型指南第 9 页把这一行的光谱范围写成 190 to 1000，λ=200 nm 写 0.12，λ=720 nm 写 0.36。终端电容 160 和感光面积 2.4 × 2.4 印在 S1227-33BQ 和 S1227-33BR 中间。型号后面有星号。` +
          placeS1226,
      ]),
      page("S1227-33BR", "2015-10", part("S1227-33BR"), [
        s1227Page +
          "一级标题写 S1227-33BR。name=\"description\" 和 og:description 都写 Features- Resin　potting type- Suppressed IR sensitivity- Low dark current。Resin 和 potting 之间是 U+3000。页面上的特性仍写 Resin potting type，中间是普通空格。主图文件名是 k_s1227-33br_s1337-33br_s12915-33r_pp_xx.jpg。",
        "规格表感光面积 2.4 × 2.4 mm。封装 Ceramic，封装类别 --。冷却 Non-cooled。反向电压最大 5 V。光谱范围 340 to 1000 nm。峰值 720 nm。光灵敏度典型 0.43 A/W。暗电流最大 5 pA。上升时间典型 0.5 μs。终端电容典型 160 pF。噪声等效功率典型 2.1×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1227Measure +
          "光谱图文件名是 KSPDB0307EA,0.jpg。外形图 data-asset 写成 KSPDA0097EB.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 17 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1227-33br_s1337-33br_s12915-33r_pp_xx.jpg。typeNameSort 写成 S01227-0033BR。类型的值和显示都写成 --。感光面积的值写成 2.4 × 2.4，显示写成 2.4 × 2.4 mm。光谱范围的值写成 340 to 1000，显示才补上 nm。光灵敏度 0.43 A/W。暗电流 5 pA。上升时间的值写成 0.5，显示写成 0.5 μs。截止频率是 --。终端电容 160 pF。噪声等效功率的值写成 2.1×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 813 KB。`,
        `手册仍是 ${s1227Sheet}，记为约 2015 年 10 月。结构表这一只窗材料 Resin potting，没有星号。外形尺寸和感光面积与 S1227-33BQ 共用。有效感光面积 5.7。200 nm 光灵敏度是横线。暗电流最大 5 pA。上升时间 0.5 µs。终端电容 160 pF。分流电阻最小 2 GΩ、典型 20 GΩ。短路电流最小 2.2 µA、典型 3.7 µA。噪声等效功率 2.1 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>。外形图号 KSPDA0097EB。图上感光面写 2.4 × 2.4。树脂灌封那句与 S1227-16BR 相同。` +
          `约 2025 年 9 月的选型指南第 9 页把这一行的光谱范围写成 340 to 1000，λ=200 nm 是横线，λ=720 nm 写 0.43。型号后面没有星号。` +
          placeS1226,
      ]),
      page("S1227-66BQ", "2015-10", part("S1227-66BQ"), [
        s1227Page +
          "一级标题写 S1227-66BQ。说明和特性与 S1227-16BQ 相同，包括 QE＝75 %。主图文件名是 k_s1227-66bq_s1337-66bq_pp_xx.jpg。",
        "规格表感光面积 5.8 × 5.8 mm。封装 Ceramic，封装类别 --。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1000 nm。峰值 720 nm。光灵敏度典型 0.36 A/W。暗电流最大 20 pA。上升时间典型 2 μs。终端电容典型 950 pF。噪声等效功率典型 5.0×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1227Measure +
          "光谱图文件名仍是 k_s1227-1010bq_sr_xx,0.jpg。外形图 data-asset 写成 KSPDA0098EB.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 18 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1227-66bq_s1337-66bq_pp_xx.jpg。typeNameSort 写成 S01227-0066BQ。类型的值和显示都写成 --。感光面积的值写成 5.8 × 5.8，显示写成 5.8 × 5.8 mm。光谱范围的值写成 190 to 1000，显示才补上 nm。光灵敏度 0.36 A/W。暗电流 20 pA。上升时间的值写成 2，显示写成 2 μs。截止频率是 --。终端电容 950 pF。噪声等效功率的值写成 5.0×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 813 KB。`,
        `手册仍是 ${s1227Sheet}，记为约 2015 年 10 月。结构表这一只外形尺寸 8.9 × 10.1 mm，窗材料 Quartz，型号后面标 *。感光面积 5.8 × 5.8 mm。有效感光面积 33。200 nm 光灵敏度最小 0.10 A/W、典型 0.12 A/W。暗电流最大 20 pA。上升时间 2 µs。终端电容 950 pF。分流电阻最小 0.5 GΩ、典型 5 GΩ。短路电流最小 11 µA、典型 16 µA。噪声等效功率 5.0 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>。外形图号 KSPDA0098EB。图上感光面写 5.8 × 5.8。窗标 Quartz window。` +
          `约 2025 年 9 月的选型指南第 9 页把这一行的光谱范围写成 190 to 1000，λ=200 nm 写 0.12，λ=720 nm 写 0.36。暗电流 20、终端电容 950 和感光面积 5.8 × 5.8 印在 S1227-66BQ 和 S1227-66BR 中间。型号后面有星号。` +
          placeS1226,
      ]),
      page("S1227-66BR", "2015-10", part("S1227-66BR"), [
        s1227Page +
          "一级标题写 S1227-66BR。说明和特性写 Resin potting type，Resin 和 potting 之间是普通空格。主图文件名是 k_s1227-66br_s1337-66br_s12915-66r_pp_xx.jpg。",
        "规格表感光面积 5.8 × 5.8 mm。封装 Ceramic，封装类别 --。冷却 Non-cooled。反向电压最大 5 V。光谱范围 340 to 1000 nm。峰值 720 nm。光灵敏度典型 0.43 A/W。暗电流最大 20 pA。上升时间典型 2 μs。终端电容典型 950 pF。噪声等效功率典型 4.2×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1227Measure +
          "光谱图文件名是 KSPDB0307EA,0.jpg。外形图不是 svg。data-asset 写成 k_s1227-66br_do_xx,0.jpg，逗号和 0 写在文件名里。目录名是 03_03_Dimensional Outline，Outline 的 O 是大写，Dimensional 和 Outline 之间有一个空格。手册这一只的图号是 KSPDA0099EB。" +
          s1226Docs,
        `${indexIntro}这一行是第 19 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1227-66br_s1337-66br_s12915-66r_pp_xx.jpg。typeNameSort 写成 S01227-0066BR。类型的值和显示都写成 --。感光面积的值写成 5.8 × 5.8，显示写成 5.8 × 5.8 mm。光谱范围的值写成 340 to 1000，显示才补上 nm。光灵敏度 0.43 A/W。暗电流 20 pA。上升时间的值写成 2，显示写成 2 μs。截止频率是 --。终端电容 950 pF。噪声等效功率的值写成 4.2×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 813 KB。`,
        `手册仍是 ${s1227Sheet}，记为约 2015 年 10 月。结构表这一只窗材料 Resin potting，没有星号。外形尺寸和感光面积与 S1227-66BQ 共用。有效感光面积 33。200 nm 光灵敏度是横线。暗电流最大 20 pA。上升时间 2 µs。终端电容 950 pF。分流电阻最小 0.5 GΩ、典型 5 GΩ。短路电流最小 13 µA、典型 19 µA。噪声等效功率 4.2 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>。外形图号 KSPDA0099EB。产品页资源名写成 k_s1227-66br_do_xx,0.jpg。图上感光面写 5.8 × 5.8。树脂灌封那句与 S1227-16BR 相同。` +
          `约 2025 年 9 月的选型指南第 9 页把这一行的光谱范围写成 340 to 1000，λ=200 nm 是横线，λ=720 nm 写 0.43。型号后面没有星号。` +
          placeS1226,
      ]),
      page("S1227-1010BQ", "2015-10", part("S1227-1010BQ"), [
        "产品页没有写发布日期。导语写 Si photodiode。一级标题写 S1227-1010BQ。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 与 S1227-16BQ 相同，包括 QE＝75 %。二级标题仍在 span class=\"Txt__Limit\" 里。二级标题下面是两个空的 p，里面只有换行，不是不换行空格。Features 前面另有一个 br，不在 p 里面。三条特性后面是 br，再接一个空的 p。没有正文段。产品页没有写应用栏。下载标 813 KB/PDF。主图文件名是 k_s1227-1010bq_s1337-1010bq_pp_xx.jpg。面包屑里的 Si photodiodes 末尾没有空格。",
        "规格表感光面积 10 × 10 mm。封装 Ceramic，封装类别 --。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1000 nm。峰值 720 nm。光灵敏度典型 0.36 A/W。暗电流最大 50 pA。上升时间典型 7 μs。终端电容典型 3000 pF。噪声等效功率典型 8.0×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1227Measure +
          "光谱图文件名是 k_s1227-1010bq_sr_xx,0.jpg，和这一只的型号相同。外形图 data-asset 写成 KSPDA0100EB.svg。目录名仍是 03_14_new_Product_Dimensional outline_svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 20 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1227-1010bq_s1337-1010bq_pp_xx.jpg。typeNameSort 写成 S01227-1010BQ，1010 前面没有再补零。类型的值和显示都写成 --。感光面积的值写成 10 × 10，显示写成 10 × 10 mm。光谱范围的值写成 190 to 1000，显示才补上 nm。光灵敏度 0.36 A/W。暗电流 50 pA。上升时间的值写成 7，显示写成 7 μs。截止频率是 --。终端电容 3000 pF。噪声等效功率的值写成 8.0×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 813 KB。`,
        `手册仍是 ${s1227Sheet}，记为约 2015 年 10 月。结构表这一只外形尺寸 15 × 16.5 mm，窗材料 Quartz，型号后面标 *。感光面积 10 × 10 mm。有效感光面积 100。200 nm 光灵敏度最小 0.10 A/W、典型 0.12 A/W。暗电流最大 50 pA。上升时间 7 µs。终端电容 3000 pF。分流电阻最小 0.2 GΩ、典型 2 GΩ。短路电流最小 32 µA、典型 44 µA。噪声等效功率 8.0 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>。外形图号 KSPDA0100EB。图上感光面写 10 × 10。窗标 Quartz window。` +
          `约 2025 年 9 月的选型指南第 9 页把这一行的光谱范围写成 190 to 1000，λ=200 nm 写 0.12，λ=720 nm 写 0.36。暗电流 50、终端电容 3000 和感光面积 10 × 10 印在 S1227-1010BQ 和 S1227-1010BR 中间。型号后面有星号。` +
          placeS1226,
      ]),
      page("S1227-1010BR", "2015-10", part("S1227-1010BR"), [
        "产品页没有写发布日期。导语写 Si photodiode。一级标题写 S1227-1010BR。页面标题和说明的写法与 S1227-1010BQ 相同，二级标题下面同样是两个只有换行的空 p，Features 在 p 外面。name=\"description\" 和 og:description 都写 Features- Resin potting window type- Suppressed IR sensitivity- Low dark current。特性第一条写 Resin potting window type。另外七只树脂灌封型号写的是 Resin potting type，没有 window。手册窗材料写 Resin potting。主图文件名是 k_s1227-1010br_s1337-1010br_s12915-1010r_pp_xx.jpg。",
        "规格表感光面积 10 × 10 mm。封装 Ceramic，封装类别 --。冷却 Non-cooled。反向电压最大 5 V。光谱范围 340 to 1000 nm。峰值 720 nm。光灵敏度典型 0.43 A/W。暗电流最大 50 pA。上升时间典型 7 μs。终端电容典型 3000 pF。噪声等效功率典型 6.7×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1227Measure +
          "光谱图文件名是 KSPDB0307EA,0.jpg。外形图 data-asset 写成 KSPDA0101EB.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 21 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1227-1010br_s1337-1010br_s12915-1010r_pp_xx.jpg。typeNameSort 写成 S01227-1010BR，1010 前面没有再补零。类型的值和显示都写成 --。感光面积的值写成 10 × 10，显示写成 10 × 10 mm。光谱范围的值写成 340 to 1000，显示才补上 nm。光灵敏度 0.43 A/W。暗电流 50 pA。上升时间的值写成 7，显示写成 7 μs。截止频率是 --。终端电容 3000 pF。噪声等效功率的值写成 6.7×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 813 KB。`,
        `手册仍是 ${s1227Sheet}，记为约 2015 年 10 月。结构表这一只窗材料 Resin potting，没有星号。外形尺寸和感光面积与 S1227-1010BQ 共用。有效感光面积 100。200 nm 光灵敏度是横线。暗电流最大 50 pA。上升时间 7 µs。终端电容 3000 pF。分流电阻最小 0.2 GΩ、典型 2 GΩ。短路电流最小 36 µA、典型 53 µA。噪声等效功率 6.7 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>。外形图号 KSPDA0101EB。图上感光面写 10 × 10。树脂灌封那句与 S1227-16BR 相同。` +
          `约 2025 年 9 月的选型指南第 9 页把这一行的光谱范围写成 340 to 1000，λ=200 nm 是横线，λ=720 nm 写 0.43。型号后面没有星号。` +
          placeS1226,
      ]),
    ],
  },

  {
    id: "s1336",
    date: "2023-07",
    companyId: "hamamatsu",
    category: "product",
    title: "S1336：滨松紫外到近红外精密测光 Si 光电二极管",
    summary:
      "产品页没有写发布日期。八只共用这一页。手册文件名是 s1336_series_kspd1022e.pdf。pdf 信息里的 Title 是 Si photodiodes S1336 series。末页写 Information described in this material is current as of July 2023。最后一行写 Cat. No. KSPD1022E09 Jul. 2023 DN，记为约 2023 年 7 月。索引 newState 都是 false，是第 22 行到第 29 行。",
    applications: [],
    technologies: [],
    models: [
      page("S1336-5BK", "2023-07", part("S1336-5BK"), [
        s1336Page +
          "一级标题写 S1336-5BK。主图文件名是 k_s1226-5bk_s1336-5bk_pp_xx.jpg。",
        "规格表感光面积 2.4 × 2.4 mm，× 是 U+00D7，两边有空格。封装 Metal，封装类别 TO-5。冷却 Non-cooled。反向电压最大 5 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.5 A/W。暗电流最大 30 pA。上升时间典型 0.2 μs，μ 是 U+03BC。终端电容典型 65 pF。噪声等效功率典型 8.1×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1336Measure +
          "光谱图是 svg，文件名 KSPDB0098EA,0.svg，逗号和 0 写在图号后面。目录名是 03_15_new_Product_graph_svg。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。地址里的文件名是 KSPDA0192EC.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。" +
          s1226Docs,
        `${indexIntro}这一行是第 22 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-5bk_s1336-5bk_pp_xx.jpg。typeNameSort 写成 S01336-0005BK。类型的值和显示都写成 --。感光面积的值写成 2.4 × 2.4，显示写成 2.4 × 2.4 mm。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.5 A/W。暗电流 30 pA。上升时间的值写成 0.2，显示写成 0.2 μs，μ 是 U+03BC。截止频率的值和显示都写成 --。终端电容 65 pF。噪声等效功率的值写成 8.1×10<sup>-15</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装的值和显示都写成 Metal。封装类别写成 TO-5。冷却的值和显示都写成 Non-cooled。手册标 784 KB。索引地址 ${index}。其余七只放在同一页。`,
        s1336SheetLead +
          "结构表这一只外形 (4)/K，窗材料硼硅玻璃。封装 TO-5 印在 S1336-5BK 和 S1336-44BQ 中间，和 S1336-44 共用。感光面积 2.4 × 2.4 mm，印在 S1336-5BQ 和 S1336-5BK 中间。工作温度 -40 to +100 °C，贮存温度 -55 to +125 °C。200 nm 光灵敏度是横线。短路电流最小 4 µA、典型 5 µA，印在两行中间，和 S1336-5BQ 共用。暗电流最大 30 pA。上升时间 0.2 µs。终端电容 65 pF。分流电阻最小 0.3 GΩ、典型 1 GΩ。噪声等效功率 8.1 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>。外形图 (4) 图号 KSPDA0192EC，与产品页资源名相同。图上感光面写 2.4 × 2.4。感光面中心对管帽中心写成 -0.3≤X≤+0.3，下一行 -0.3≤Y≤+0.3。" +
          s1336Window +
          s1336Guide +
          "这一行光谱范围 320 to 1100，λ=200 nm 是横线。暗电流 30、终端电容 65 和感光面积 2.4 × 2.4 印在 S1336-5BQ 和 S1336-5BK 中间。型号后面没有星号。" +
          placeS1336,
      ]),
      page("S1336-5BQ", "2023-07", part("S1336-5BQ"), [
        s1336Page +
          "一级标题写 S1336-5BQ。主图文件名是 k_s1226-5bq_s1336-5bq_pp_xx.jpg。",
        "规格表感光面积 2.4 × 2.4 mm。封装 Metal，封装类别 TO-5。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1100 nm。峰值 960 nm。光灵敏度典型 0.5 A/W。暗电流最大 30 pA。上升时间典型 0.2 μs。终端电容典型 65 pF。噪声等效功率典型 8.1×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1336Measure +
          "光谱图文件名仍是 KSPDB0098EA,0.svg。外形图 data-asset 写成 KSPDA0198EB.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 23 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-5bq_s1336-5bq_pp_xx.jpg。typeNameSort 写成 S01336-0005BQ。类型的值和显示都写成 --。感光面积的值写成 2.4 × 2.4，显示写成 2.4 × 2.4 mm。光谱范围的值写成 190 to 1100，显示才补上 nm。光灵敏度 0.5 A/W。暗电流 30 pA。上升时间的值写成 0.2，显示写成 0.2 μs。截止频率是 --。终端电容 65 pF。噪声等效功率的值写成 8.1×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-5。冷却 Non-cooled。手册标 784 KB。`,
        s1336SheetLead +
          "结构表这一只外形 (3)/Q，窗材料石英玻璃，型号后面标 *3。感光面积与 S1336-5BK 共用。工作温度 -20 to +60 °C，贮存温度 -55 to +80 °C。200 nm 光灵敏度最小 0.10 A/W、典型 0.12 A/W。短路电流与 S1336-5BK 共用那一对 4 µA 和 5 µA。暗电流最大 30 pA。上升时间 0.2 µs。终端电容 65 pF。分流电阻最小 0.3 GΩ、典型 1 GΩ。噪声等效功率 8.1 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>。外形图 (3) 图号 KSPDA0198EB，与产品页资源名相同。图上感光面写 2.4 × 2.4。感光面中心对管帽中心写成 -0.3≤X≤+0.3，下一行 -0.3≤Y≤+0.3。" +
          s1336Window +
          "约 2025 年 9 月的选型指南第 7 页把这一行的光谱范围写成 190 to 1100，λ=200 nm 写 0.12，没有印手册里的最小 0.10。型号后面有星号。" +
          placeS1336,
      ]),
      page("S1336-8BK", "2023-07", part("S1336-8BK"), [
        s1336Page +
          "一级标题写 S1336-8BK。主图文件名是 k_s1226-8bk_s1336-8bk_pp_xx.jpg。",
        "规格表感光面积 5.8 × 5.8 mm。封装 Metal，封装类别 TO-8。冷却 Non-cooled。反向电压最大 5 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.5 A/W。暗电流最大 100 pA。上升时间典型 1 μs。终端电容典型 380 pF。噪声等效功率典型 1.3×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1336Measure +
          "光谱图文件名仍是 KSPDB0098EA,0.svg。外形图 data-asset 写成 KSPDA0194EC.svg，和 S1336-44BK 的资源名相同。" +
          s1226Docs,
        `${indexIntro}这一行是第 24 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-8bk_s1336-8bk_pp_xx.jpg。typeNameSort 写成 S01336-0008BK。类型的值和显示都写成 --。感光面积的值写成 5.8 × 5.8，显示写成 5.8 × 5.8 mm。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.5 A/W。暗电流 100 pA。上升时间的值写成 1，显示写成 1 μs。截止频率是 --。终端电容 380 pF。噪声等效功率的值写成 1.3×10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-8。冷却 Non-cooled。手册标 784 KB。`,
        s1336SheetLead +
          "结构表这一只外形 (8)/K，窗材料硼硅玻璃。封装 TO-8 印在 S1336-8BQ 和 S1336-8BK 中间。感光面积 5.8 × 5.8 mm，印在两行中间。工作温度 -40 to +100 °C，贮存温度 -55 to +125 °C。200 nm 光灵敏度是横线。短路电流最小 22 µA、典型 28 µA，印在两行中间，和 S1336-8BQ 共用。暗电流最大 100 pA。上升时间 1 µs。终端电容 380 pF。分流电阻最小 0.1 GΩ、典型 0.4 GΩ。噪声等效功率 1.3 × 10<sup>-14</sup> W/Hz<sup>1/2</sup>。图题还写 S2386-8K。文本层同时印 KSPDA0193EC 和 KSPDA0194EC。产品页资源名是 KSPDA0194EC.svg。图上感光面写 5.8 × 5.8，另有 0.085。感光面中心对管帽中心写成 -0.315≤X≤+0.485，下一行 -0.4≤Y≤+0.4。Index mark ( 1.4)，左括号后面有空格。" +
          s1336Window +
          "S2386 是别的前缀，没有放进这一页。约 2025 年 9 月的选型指南第 7 页把这一行的光谱范围写成 320 to 1100，λ=200 nm 是横线。暗电流 100、终端电容 380 和感光面积 5.8 × 5.8 印在 S1336-8BQ 和 S1336-8BK 中间。封装 TO-8 印在这一对中间。型号后面没有星号。" +
          placeS1336,
      ]),
      page("S1336-8BQ", "2023-07", part("S1336-8BQ"), [
        s1336Page +
          "一级标题写 S1336-8BQ。主图文件名是 k_s1226-8bq_s1336-8bq_pp_xx.jpg。",
        "规格表感光面积 5.8 × 5.8 mm。封装 Metal，封装类别 TO-8。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1100 nm。峰值 960 nm。光灵敏度典型 0.5 A/W。暗电流最大 100 pA。上升时间典型 1 μs。终端电容典型 380 pF。噪声等效功率典型 1.3×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1336Measure +
          "光谱图文件名仍是 KSPDB0098EA,0.svg。外形图 data-asset 写成 KSPDA0200EC.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 25 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-8bq_s1336-8bq_pp_xx.jpg。typeNameSort 写成 S01336-0008BQ。类型的值和显示都写成 --。感光面积的值写成 5.8 × 5.8，显示写成 5.8 × 5.8 mm。光谱范围的值写成 190 to 1100，显示才补上 nm。光灵敏度 0.5 A/W。暗电流 100 pA。上升时间的值写成 1，显示写成 1 μs。截止频率是 --。终端电容 380 pF。噪声等效功率的值写成 1.3×10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-8。冷却 Non-cooled。手册标 784 KB。`,
        s1336SheetLead +
          "结构表这一只外形 (7)/Q，窗材料石英玻璃，型号后面标 *3。感光面积与 S1336-8BK 共用。工作温度 -20 to +60 °C，贮存温度 -55 to +80 °C。200 nm 光灵敏度最小 0.10 A/W、典型 0.12 A/W。短路电流与 S1336-8BK 共用那一对 22 µA 和 28 µA。暗电流最大 100 pA。上升时间 1 µs。终端电容 380 pF。分流电阻最小 0.1 GΩ、典型 0.4 GΩ。噪声等效功率 1.3 × 10<sup>-14</sup> W/Hz<sup>1/2</sup>。外形图 (7) 图号 KSPDA0200EC，与产品页资源名相同。图上感光面写 5.8 × 5.8，另有 0.085。感光面中心对管帽中心写成 -0.315≤X≤+0.485，下一行 -0.4≤Y≤+0.4。Index mark ( 1.4)，左括号后面有空格。" +
          s1336Window +
          "约 2025 年 9 月的选型指南第 7 页把这一行的光谱范围写成 190 to 1100，λ=200 nm 写 0.12，没有印手册里的最小 0.10。型号后面有星号。" +
          placeS1336,
      ]),
      page("S1336-18BK", "2023-07", part("S1336-18BK"), [
        s1336Page +
          "一级标题写 S1336-18BK。主图文件名是 k_s1226-18bk_s1336-18bk_pp_xx.jpg。",
        "规格表感光面积 1.1 × 1.1 mm。封装 Metal，封装类别 TO-18。冷却 Non-cooled。反向电压最大 5 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.5 A/W。暗电流最大 20 pA。上升时间典型 0.1 μs。终端电容典型 20 pF。噪声等效功率典型 5.7×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1336Measure +
          "光谱图文件名仍是 KSPDB0098EA,0.svg。外形图 data-asset 写成 KSPDA0191ED.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 26 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-18bk_s1336-18bk_pp_xx.jpg。typeNameSort 写成 S01336-0018BK。类型的值和显示都写成 --。感光面积的值写成 1.1 × 1.1，显示写成 1.1 × 1.1 mm。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.5 A/W。暗电流 20 pA。上升时间的值写成 0.1，显示写成 0.1 μs。截止频率是 --。终端电容 20 pF。噪声等效功率的值写成 5.7×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-18。冷却 Non-cooled。手册标 784 KB。`,
        s1336SheetLead +
          "结构表这一只外形 (2)/K，窗材料硼硅玻璃。封装 TO-18 印在 S1336-18BQ 和 S1336-18BK 中间。感光面积 1.1 × 1.1 mm，印在两行中间。工作温度 -40 to +100 °C，贮存温度 -55 to +125 °C。200 nm 光灵敏度是横线。短路电流写在这一行，最小 0.9 µA、典型 1.0 µA。暗电流最大 20 pA。上升时间 0.1 µs。终端电容 20 pF。分流电阻最小 0.5 GΩ、典型 2 GΩ，印在两行中间，和 S1336-18BQ 共用。噪声等效功率 5.7 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>。图题还写 S2386-18K。手册图号 KSPDA0191EC。产品页资源名是 KSPDA0191ED.svg，修订字母不同。图上感光面写 1.1 × 1.1。感光面中心对管帽中心写成 -0.3≤X≤+0.3，下一行 -0.3≤Y≤+0.3。" +
          s1336Window +
          "S2386 是别的前缀，没有放进这一页。约 2025 年 9 月的选型指南第 7 页把这一行的光谱范围写成 320 to 1100，λ=200 nm 是横线。暗电流 20、终端电容 20 和感光面积 1.1 × 1.1 印在 S1336-18BQ 和 S1336-18BK 中间。封装 TO-18 印在这一对中间。型号后面没有星号。" +
          placeS1336,
      ]),
      page("S1336-18BQ", "2023-07", part("S1336-18BQ"), [
        s1336Page +
          "一级标题写 S1336-18BQ。主图文件名是 k_s1226-18bq_s1336-18bq_pp_xx.jpg。",
        "规格表感光面积 1.1 × 1.1 mm。封装 Metal，封装类别 TO-18。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1100 nm。峰值 960 nm。光灵敏度典型 0.5 A/W。暗电流最大 20 pA。上升时间典型 0.1 μs。终端电容典型 20 pF。噪声等效功率典型 5.7×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1336Measure +
          "光谱图文件名仍是 KSPDB0098EA,0.svg。外形图 data-asset 写成 KSPDA0197E.svg，图号后面没有 C。" +
          s1226Docs,
        `${indexIntro}这一行是第 27 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-18bq_s1336-18bq_pp_xx.jpg。typeNameSort 写成 S01336-0018BQ。类型的值和显示都写成 --。感光面积的值写成 1.1 × 1.1，显示写成 1.1 × 1.1 mm。光谱范围的值写成 190 to 1100，显示才补上 nm。光灵敏度 0.5 A/W。暗电流 20 pA。上升时间的值写成 0.1，显示写成 0.1 μs。截止频率是 --。终端电容 20 pF。噪声等效功率的值写成 5.7×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-18。冷却 Non-cooled。手册标 784 KB。`,
        s1336SheetLead +
          "结构表这一只外形 (1)/Q，窗材料石英玻璃，型号后面标 *3。感光面积与 S1336-18BK 共用。工作温度 -20 to +60 °C，贮存温度 -55 to +80 °C。200 nm 光灵敏度最小 0.10 A/W、典型 0.12 A/W。短路电流写在这一行，最小 1 µA、典型 1.2 µA。暗电流最大 20 pA。上升时间 0.1 µs。终端电容 20 pF。分流电阻与 S1336-18BK 共用，最小 0.5 GΩ、典型 2 GΩ。噪声等效功率 5.7 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>。手册图号 KSPDA0197EC。产品页资源名是 KSPDA0197E.svg，没有 C。图上感光面写 1.1 × 1.1。感光面中心对管帽中心写成 -0.3≤X≤+0.3，下一行 -0.3≤Y≤+0.3。" +
          s1336Window +
          "约 2025 年 9 月的选型指南第 7 页把这一行的光谱范围写成 190 to 1100，λ=200 nm 写 0.12，没有印手册里的最小 0.10。型号后面有星号。" +
          placeS1336,
      ]),
      page("S1336-44BK", "2023-07", part("S1336-44BK"), [
        s1336Page +
          "一级标题写 S1336-44BK。主图文件名是 k_s1226-44bk_s1336-44bk_pp_xx.jpg。",
        "规格表感光面积 3.6 × 3.6 mm。封装 Metal，封装类别 TO-5。冷却 Non-cooled。反向电压最大 5 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.5 A/W。暗电流最大 50 pA。上升时间典型 0.5 μs。终端电容典型 150 pF。噪声等效功率典型 1.0×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1336Measure +
          "光谱图文件名仍是 KSPDB0098EA,0.svg。外形图 data-asset 写成 KSPDA0194EC.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 28 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-44bk_s1336-44bk_pp_xx.jpg。typeNameSort 写成 S01336-0044BK。类型的值和显示都写成 --。感光面积的值写成 3.6 × 3.6，显示写成 3.6 × 3.6 mm。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.5 A/W。暗电流 50 pA。上升时间的值写成 0.5，显示写成 0.5 μs。截止频率是 --。终端电容 150 pF。噪声等效功率的值写成 1.0×10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-5。冷却 Non-cooled。手册标 784 KB。`,
        s1336SheetLead +
          "结构表这一只外形 (6)/K，窗材料硼硅玻璃。封装 TO-5 与 S1336-5 共用。感光面积 3.6 × 3.6 mm，印在 S1336-44BQ 和 S1336-44BK 中间。工作温度 -40 to +100 °C，贮存温度 -55 to +125 °C。200 nm 光灵敏度是横线。短路电流最小 8 µA、典型 10 µA，印在两行中间，和 S1336-44BQ 共用。暗电流最大 50 pA。上升时间 0.5 µs。终端电容 150 pF。分流电阻最小 0.2 GΩ、典型 0.6 GΩ。噪声等效功率 1.0 × 10<sup>-14</sup> W/Hz<sup>1/2</sup>。图题文本层写成 (S1223 S1336-44BK，S1223 和 S1336 之间没有逗号。外形图 (6) 图号 KSPDA0194EC，与产品页资源名相同。图上感光面写 3.6 × 3.6，另有 0.3。感光面中心对管帽中心写成 -0.6≤X≤0，0 前面没有加号，下一行 -0.3≤Y≤+0.3。" +
          s1336Window +
          "S1223 是别的前缀，已经单独成页。约 2025 年 9 月的选型指南第 7 页把这一行的光谱范围写成 320 to 1100，λ=200 nm 是横线。暗电流 50、终端电容 150 和感光面积 3.6 × 3.6 印在 S1336-44BQ 和 S1336-44BK 中间。型号后面没有星号。" +
          placeS1336,
      ]),
      page("S1336-44BQ", "2023-07", part("S1336-44BQ"), [
        s1336Page +
          "一级标题写 S1336-44BQ。主图文件名是 k_s1226-44bq_s1336-44bq_pp_xx.jpg。",
        "规格表感光面积 3.6 × 3.6 mm。封装 Metal，封装类别 TO-5。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1100 nm。峰值 960 nm。光灵敏度典型 0.5 A/W。暗电流最大 50 pA。上升时间典型 0.5 μs。终端电容典型 150 pF。噪声等效功率典型 1.0×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1336Measure +
          "光谱图文件名仍是 KSPDB0098EA,0.svg。外形图 data-asset 写成 KSPDA0199EB.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 29 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-44bq_s1336-44bq_pp_xx.jpg。typeNameSort 写成 S01336-0044BQ。类型的值和显示都写成 --。感光面积的值写成 3.6 × 3.6，显示写成 3.6 × 3.6 mm。光谱范围的值写成 190 to 1100，显示才补上 nm。光灵敏度 0.5 A/W。暗电流 50 pA。上升时间的值写成 0.5，显示写成 0.5 μs。截止频率是 --。终端电容 150 pF。噪声等效功率的值写成 1.0×10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-5。冷却 Non-cooled。手册标 784 KB。`,
        s1336SheetLead +
          "结构表这一只外形 (5)/Q，窗材料石英玻璃，型号后面标 *3。感光面积与 S1336-44BK 共用。工作温度 -20 to +60 °C，贮存温度 -55 to +80 °C。200 nm 光灵敏度最小 0.10 A/W、典型 0.12 A/W。短路电流与 S1336-44BK 共用那一对 8 µA 和 10 µA。暗电流最大 50 pA。上升时间 0.5 µs。终端电容 150 pF。分流电阻最小 0.2 GΩ、典型 0.6 GΩ。噪声等效功率 1.0 × 10<sup>-14</sup> W/Hz<sup>1/2</sup>。外形图 (5) 图号 KSPDA0199EB，与产品页资源名相同。图上感光面写 3.6 × 3.6，另有 0.3。感光面中心对管帽中心写成 -0.6≤X≤0，0 前面没有加号，下一行 -0.3≤Y≤+0.3。" +
          s1336Window +
          "约 2025 年 9 月的选型指南第 7 页把这一行的光谱范围写成 190 to 1100，λ=200 nm 写 0.12，没有印手册里的最小 0.10。型号后面有星号。" +
          placeS1336,
      ]),
    ],
  },

  {
    id: "s1337",
    date: "2015-10",
    companyId: "hamamatsu",
    category: "product",
    title: "S1337：滨松紫外到红外精密测光 Si 光电二极管",
    summary:
      "产品页没有写发布日期。九只共用这一页。手册文件名是 s1337_series_kspd1032e.pdf。pdf 信息里的 Title 是 Si photodiode S1337 series。末页写 Information described in this material is current as of October, 2015，October 后面有逗号。最后一行写 Cat. No. KSPD1032E07  Oct. 2015 DN，Oct 前面有两个空格，记为约 2015 年 10 月。索引 newState 都是 false，是第 30 行到第 38 行。",
    applications: [],
    technologies: [],
    models: [
      page("S1337-16BQ", "2015-10", part("S1337-16BQ"), [
        s1337Page +
          "一级标题写 S1337-16BQ。主图文件名是 k_s1227-16bq_s1337-16bq_pp_xx.jpg。name=\"description\" 和 og:description 都写 Features-Low capacitance。Features 和连字符之间没有空格，连字符后面也没有空格。特性只有一条：Low capacitance。手册特性还有 High UV sensitivity: QE 75% (λ=200 nm)，这一页没有写。",
        "规格表感光面积 5.9 × 1.1 mm，× 是 U+00D7，两边有空格。封装 Ceramic，封装类别 --。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1100 nm。峰值 960 nm。光灵敏度典型 0.5 A/W。暗电流最大 50 pA。上升时间典型 0.2 μs，μ 是 U+03BC。终端电容典型 65 pF。噪声等效功率典型 1.0×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1337Measure +
          "光谱图是 jpeg，文件名 k_s1337-1010bq_sr_xx,0.jpg，文件名写的是 S1337-1010BQ。目录名是 03_02_Characteristic Chart。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KSPDA0105EB.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。" +
          s1226Docs,
        `${indexIntro}这一行是第 30 行，newState 是 false。productName 写 Si photodiode。productExp 写 For UV to IR precision photometry, for analytical instrument, optical measurement equipment，IR 后面没有逗号，和二级标题不同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1227-16bq_s1337-16bq_pp_xx.jpg。typeNameSort 写成 S01337-0016BQ。类型的值和显示都写成 --。感光面积的值写成 5.9 × 1.1，显示写成 5.9 × 1.1 mm。光谱范围的值写成 190 to 1100，显示才补上 nm。光灵敏度 0.5 A/W。暗电流 50 pA。上升时间的值写成 0.2，显示写成 0.2 μs，μ 是 U+03BC。截止频率的值和显示都写成 --。终端电容 65 pF。噪声等效功率的值写成 1.0×10<sup>-14</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装的值和显示都写成 Ceramic。封装类别写成 --。冷却的值和显示都写成 Non-cooled。手册标 239 KB。索引地址 ${index}。其余八只放在同一页。`,
        s1337SheetLead +
          "结构表这一只窗材料 Quartz，型号后面标 *。外形尺寸 2.7 × 15 mm、感光面积 1.1 × 5.9 mm、有效感光面积 5.9 印在 S1337-16BQ 和 S1337-16BR 中间。产品页和索引把感光面积写成 5.9 × 1.1。工作温度 -20 to +60 °C、贮存温度 -20 to +80 °C 印在前八只中间。反向电压的数字 5 基线与 S1337-66BQ 这一行相同，前八只没有各自再写一个 5。200 nm 光灵敏度最小 0.10 A/W、典型 0.12 A/W。短路电流写在这一行，最小 4.0 µA、典型 5.3 µA。暗电流最大 50 pA、上升时间 0.2 μs、终端电容 65 pF、分流电阻最小 0.2 GΩ、典型 0.6 GΩ，印在两行中间，和 S1337-16BR 共用。噪声等效功率 1.0 × 10<sup>-14</sup> W/Hz<sup>1/2</sup>。外形图号 KSPDA0105EB，与产品页资源名相同。图上感光面写 1.1 × 5.9。窗标 Quartz window。" +
          s1337GuideEight +
          "这一对暗电流 50 和感光面积 1.1 × 5.9 印在 S1337-16BQ 和 S1337-16BR 中间。终端电容 65 印在 S1337-16 和 S1337-33 四只中间，33 这一对没有再写一个 65。型号后面有星号。" +
          placeS1337,
      ]),
      page("S1337-16BR", "2015-10", part("S1337-16BR"), [
        s1337Page +
          "一级标题写 S1337-16BR。主图文件名是 k_s1227-16br_s1337-16br_s12915-16r_pp.xx.jpg，pp 和 xx 之间是句点。name=\"description\" 和 og:description 都写 Features-High UV sensitivity: QE=75% (λ=200 nm)-Low capacitance。等号是 ASCII =，75 和百分号之间没有空格。特性两条：High UV sensitivity: QE=75% (λ=200 nm)、Low capacitance。手册这一只 200 nm 光灵敏度是横线，窗材料是 Resin potting。",
        "规格表感光面积 5.9 × 1.1 mm。封装 Ceramic，封装类别 --。冷却 Non-cooled。反向电压最大 5 V。光谱范围 340 to 1100 nm。峰值 960 nm。光灵敏度典型 0.62 A/W。暗电流最大 50 pA。上升时间典型 0.2 μs。终端电容典型 65 pF。噪声等效功率典型 8.4×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1337Measure +
          "光谱图文件名是 KSPDB0306EA,0.jpg，和手册 BR 图号相同。外形图 data-asset 写成 KSPDA0106EB.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 31 行，newState 是 false。productName 写 Si photodiode。productExp 与 S1337-16BQ 相同，IR 后面没有逗号。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1227-16br_s1337-16br_s12915-16r_pp.xx.jpg，pp 和 xx 之间是句点。typeNameSort 写成 S01337-0016BR。类型的值和显示都写成 --。感光面积的值写成 5.9 × 1.1，显示写成 5.9 × 1.1 mm。光谱范围的值写成 340 to 1100，显示才补上 nm。光灵敏度 0.62 A/W。暗电流 50 pA。上升时间的值写成 0.2，显示写成 0.2 μs。截止频率是 --。终端电容 65 pF。噪声等效功率的值写成 8.4×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 239 KB。`,
        s1337SheetLead +
          "结构表这一只窗材料 Resin potting，型号后面没有星号。外形尺寸、感光面积和有效感光面积与 S1337-16BQ 共用。200 nm 光灵敏度是横线。短路电流写在这一行，最小 4.4 µA、典型 6.2 µA。He-Ne 633 nm 是 0.4 A/W，GaAs LED 930 nm 是 0.6 A/W。暗电流、上升时间、终端电容和分流电阻与 S1337-16BQ 共用。噪声等效功率 8.4 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>。外形图号 KSPDA0106EB，与产品页资源名相同。图上感光面写 1.1 × 5.9。" +
          s1337Resin +
          "约 2025 年 9 月的选型指南第 7 页把这一行的光谱范围写成 340 to 1100，λ=200 nm 是横线，λ=960 nm 写 0.62。型号后面没有星号。" +
          placeS1337,
      ]),
      page("S1337-21", "2015-10", part("S1337-21"), [
        s1337Page +
          "一级标题写 S1337-21。主图文件名是 k_s3204-09_pp_xx.jpg，文件名写的是 S3204。name=\"description\" 和 og:description 都写 Features-Low capacitance。特性只有一条：Low capacitance。",
        "规格表感光面积 18 × 18 mm。封装 Ceramic，封装类别 Unsealed。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1100 nm。峰值 960 nm。光灵敏度典型 0.52 A/W。暗电流最大 500 pA。上升时间典型 8 μs。终端电容典型 4000 pF。噪声等效功率典型 2.5×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1337Measure +
          "光谱图文件名仍是 k_s1337-1010bq_sr_xx,0.jpg。外形图 data-asset 写成 KSPDA0190EA.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 32 行，newState 是 false。productName 写 Si photodiode。productExp 写 UV to IR sensitivity, low dark current, For spectrophotometer, analytical instruments, medical instruments.，末尾有句号，和二级标题不同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s3204-09_pp_xx.jpg。typeNameSort 写成 S01337-0021。类型的值和显示都写成 --。感光面积的值写成 18 × 18，显示写成 18 × 18 mm。光谱范围的值写成 190 to 1100，显示才补上 nm。光灵敏度 0.52 A/W。暗电流 500 pA。上升时间的值写成 8，显示写成 8 μs。截止频率是 --。终端电容 4000 pF。噪声等效功率的值写成 2.5×10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 Unsealed。冷却 Non-cooled。手册标 239 KB。`,
        s1337SheetLead +
          "结构表这一只窗材料 Unsealed，型号后面标 *。外形尺寸 25.5 × 25.5 mm、感光面积 18 × 18 mm、有效感光面积 324 写在这一行。工作温度 0 to +60 °C，贮存温度 0 to +80 °C，也写在这一行，不和前八只共用 -20 to +60。这一行没有再写反向电压 5。200 nm 光灵敏度最小 0.10 A/W、典型 0.13 A/W。λp 光灵敏度 0.52 A/W。He-Ne 633 nm 是 0.34 A/W，GaAs LED 930 nm 是 0.51 A/W。短路电流最小 200 µA、典型 250 µA。暗电流最大 500 pA。上升时间 8 μs。终端电容 4000 pF。分流电阻最小 0.02 GΩ、典型 0.1 GΩ。噪声等效功率 2.5 × 10<sup>-14</sup> W/Hz<sup>1/2</sup>。外形图号 KSPDA0190EA，与产品页资源名相同。图上感光面写 18 × 18。图上写 White ceramic。引线直径文本层写成 ȁ0.45，ȁ 是 U+0201。25.5 的公差分成两行，一行 +0，一行 -0.6。" +
          `${guide}第 8 页才列出这一只。λ=200 nm 写 0.13，没有印手册里的最小 0.10。λ=960 nm 写 0.52。暗电流 500。终端电容 4000。感光面积 18 × 18。封装写成两行，Ceramic 和 (unsealed)。型号后面的星号是 *1。注 *1 写 Refer to “Precautions against UV light exposure (P.45).”。光谱图号 KSPDB0421EB，图题方括号写 S1337-21，方括号内侧各有两个 U+2005。图注写 (Typ. Ta=25 ˚C)，˚ 是 U+02DA。手册把 S1337-21 画在 KSPDB0102ED 上。同一页还有 S2281，是别的前缀，没有放进这一页。页脚页码写 8 / 46。` +
          placeS1337,
      ]),
      page("S1337-33BQ", "2015-10", part("S1337-33BQ"), [
        s1337Page +
          "一级标题写 S1337-33BQ。主图文件名是 k_s1227-33bq_s1337-33bq_pp_xx.jpg。name=\"description\" 和 og:description 都写 Features-High UV sensitivity: QE 75% (λ=200 nm)-Low capacitance。75 和百分号之间有空格。特性两条：High UV sensitivity: QE 75% (λ=200 nm)、Low capacitance。",
        "规格表感光面积 2.4 × 2.4 mm。封装 Ceramic，封装类别 --。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1100 nm。峰值 960 nm。光灵敏度典型 0.5 A/W。暗电流最大 30 pA。上升时间典型 0.2 μs。终端电容典型 65 pF。噪声等效功率典型 8.1×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1337Measure +
          "光谱图文件名仍是 k_s1337-1010bq_sr_xx,0.jpg。外形图 data-asset 写成 KSPDA0107EB.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 33 行，newState 是 false。productName 写 Si photodiode。productExp 与 S1337-16BQ 相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1227-33bq_s1337-33bq_pp_xx.jpg。typeNameSort 写成 S01337-0033BQ。类型的值和显示都写成 --。感光面积的值写成 2.4 × 2.4，显示写成 2.4 × 2.4 mm。光谱范围的值写成 190 to 1100，显示才补上 nm。光灵敏度 0.5 A/W。暗电流 30 pA。上升时间的值写成 0.2，显示写成 0.2 μs。截止频率是 --。终端电容 65 pF。噪声等效功率的值写成 8.1×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 239 KB。`,
        s1337SheetLead +
          "结构表这一只窗材料 Quartz，型号后面标 *。外形尺寸 6 × 7.6 mm、感光面积 2.4 × 2.4 mm、有效感光面积 5.7 印在 S1337-33BQ 和 S1337-33BR 中间。200 nm 光灵敏度最小 0.10 A/W、典型 0.12 A/W。短路电流写在这一行，最小 4.0 µA、典型 5.0 µA。暗电流最大 30 pA、上升时间 0.2 μs、终端电容 65 pF、分流电阻最小 0.3 GΩ、典型 1 GΩ，印在两行中间，和 S1337-33BR 共用。噪声等效功率 8.1 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>。外形图号 KSPDA0107EB，与产品页资源名相同。图上感光面写 2.4 × 2.4。窗标 Quartz window。" +
          "约 2025 年 9 月的选型指南第 7 页把这一行的光谱范围写成 190 to 1100，λ=200 nm 写 0.12，λ=960 nm 写 0.5。暗电流 30 和感光面积 2.4 × 2.4 印在这一对中间。终端电容没有再写，和 S1337-16 共用中间的 65。型号后面有星号。" +
          placeS1337,
      ]),
      page("S1337-33BR", "2015-10", part("S1337-33BR"), [
        s1337Page +
          "一级标题写 S1337-33BR。主图文件名是 k_s1227-33br_s1337-33br_s12915-33r_pp_xx.jpg。name=\"description\" 和 og:description 都写 Features-Low capacitance。特性只有一条：Low capacitance。",
        "规格表感光面积 2.4 × 2.4 mm。封装 Ceramic，封装类别 --。冷却 Non-cooled。反向电压最大 5 V。光谱范围 340 to 1100 nm。峰值 960 nm。光灵敏度典型 0.62 A/W。暗电流最大 30 pA。上升时间典型 0.2 μs。终端电容典型 65 pF。噪声等效功率典型 6.5×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1337Measure +
          "光谱图文件名是 KSPDB0306EA,0.jpg。外形图 data-asset 写成 KSPDA0108EB.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 34 行，newState 是 false。productName 写 Si photodiode。productExp 与 S1337-16BQ 相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1227-33br_s1337-33br_s12915-33r_pp_xx.jpg。typeNameSort 写成 S01337-0033BR。类型的值和显示都写成 --。感光面积的值写成 2.4 × 2.4，显示写成 2.4 × 2.4 mm。光谱范围的值写成 340 to 1100，显示才补上 nm。光灵敏度 0.62 A/W。暗电流 30 pA。上升时间的值写成 0.2，显示写成 0.2 μs。截止频率是 --。终端电容 65 pF。噪声等效功率的值写成 6.5×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 239 KB。`,
        s1337SheetLead +
          "结构表这一只窗材料 Resin potting，型号后面没有星号。外形尺寸、感光面积和有效感光面积与 S1337-33BQ 共用。200 nm 光灵敏度是横线。短路电流写在这一行，最小 4.4 µA、典型 6.2 µA。暗电流、上升时间、终端电容和分流电阻与 S1337-33BQ 共用。噪声等效功率 6.5 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>。外形图号 KSPDA0108EB，与产品页资源名相同。图上感光面写 2.4 × 2.4。" +
          s1337Resin +
          "约 2025 年 9 月的选型指南第 7 页把这一行的光谱范围写成 340 to 1100，λ=200 nm 是横线，λ=960 nm 写 0.62。型号后面没有星号。" +
          placeS1337,
      ]),
      page("S1337-66BQ", "2015-10", part("S1337-66BQ"), [
        s1337Page +
          "一级标题写 S1337-66BQ。主图文件名是 k_s1227-66bq_s1337-66bq_pp_xx.jpg。name=\"description\" 和 og:description 都写 Features-High UV sensitivity: QE 75% (λ=200 nm)-Low capacitance。特性两条与 S1337-33BQ 相同。",
        "规格表感光面积 5.8 × 5.8 mm。封装 Ceramic，封装类别 --。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1100 nm。峰值 960 nm。光灵敏度典型 0.5 A/W。暗电流最大 100 pA。上升时间典型 1 μs。终端电容典型 380 pF。噪声等效功率典型 1.3×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1337Measure +
          "光谱图文件名仍是 k_s1337-1010bq_sr_xx,0.jpg。外形图 data-asset 写成 KSPDA0109EB.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 35 行，newState 是 false。productName 写 Si photodiode。productExp 与 S1337-16BQ 相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1227-66bq_s1337-66bq_pp_xx.jpg。typeNameSort 写成 S01337-0066BQ。类型的值和显示都写成 --。感光面积的值写成 5.8 × 5.8，显示写成 5.8 × 5.8 mm。光谱范围的值写成 190 to 1100，显示才补上 nm。光灵敏度 0.5 A/W。暗电流 100 pA。上升时间的值写成 1，显示写成 1 μs。截止频率是 --。终端电容 380 pF。噪声等效功率的值写成 1.3×10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 239 KB。`,
        s1337SheetLead +
          "结构表这一只窗材料 Quartz，型号后面标 *。外形尺寸 8.9 × 10.1 mm、感光面积 5.8 × 5.8 mm、有效感光面积 33 印在 S1337-66BQ 和 S1337-66BR 中间。200 nm 光灵敏度最小 0.10 A/W、典型 0.12 A/W。短路电流写在这一行，最小 20 µA、典型 27 µA。暗电流最大 100 pA、上升时间 1 μs、终端电容 380 pF、分流电阻最小 0.1 GΩ、典型 0.4 GΩ，印在两行中间，和 S1337-66BR 共用。噪声等效功率 1.3 × 10<sup>-14</sup> W/Hz<sup>1/2</sup>。外形图号 KSPDA0109EB，与产品页资源名相同。图上感光面写 5.8 × 5.8。窗标 Quartz window。" +
          "约 2025 年 9 月的选型指南第 7 页把这一行的光谱范围写成 190 to 1100，λ=200 nm 写 0.12，λ=960 nm 写 0.5。暗电流 100、终端电容 380 和感光面积 5.8 × 5.8 印在这一对中间。型号后面有星号。" +
          placeS1337,
      ]),
      page("S1337-66BR", "2015-10", part("S1337-66BR"), [
        s1337Page +
          "一级标题写 S1337-66BR。主图文件名是 k_s1227-66br_s1337-66br_s12915-66r_pp_xx.jpg。name=\"description\" 和 og:description 都写 Features-Low capacitance。特性只有一条：Low capacitance。",
        "规格表感光面积 5.8 × 5.8 mm。封装 Ceramic，封装类别 --。冷却 Non-cooled。反向电压最大 5 V。光谱范围 340 to 1100 nm。峰值 960 nm。光灵敏度典型 0.62 A/W。暗电流最大 100 pA。上升时间典型 1 μs。终端电容典型 380 pF。噪声等效功率典型 1.0×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1337Measure +
          "光谱图文件名是 KSPDB0306EA,0.jpg。外形图 data-asset 写成 KSPDA0110EB.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 36 行，newState 是 false。productName 写 Si photodiode。productExp 与 S1337-16BQ 相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1227-66br_s1337-66br_s12915-66r_pp_xx.jpg。typeNameSort 写成 S01337-0066BR。类型的值和显示都写成 --。感光面积的值写成 5.8 × 5.8，显示写成 5.8 × 5.8 mm。光谱范围的值写成 340 to 1100，显示才补上 nm。光灵敏度 0.62 A/W。暗电流 100 pA。上升时间的值写成 1，显示写成 1 μs。截止频率是 --。终端电容 380 pF。噪声等效功率的值写成 1.0×10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 239 KB。`,
        s1337SheetLead +
          "结构表这一只窗材料 Resin potting，型号后面没有星号。外形尺寸、感光面积和有效感光面积与 S1337-66BQ 共用。200 nm 光灵敏度是横线。短路电流写在这一行，最小 22 µA、典型 33 µA。暗电流、上升时间、终端电容和分流电阻与 S1337-66BQ 共用。噪声等效功率 1.0 × 10<sup>-14</sup> W/Hz<sup>1/2</sup>。外形图号 KSPDA0110EB，与产品页资源名相同。图上感光面写 5.8 × 5.8。" +
          s1337Resin +
          "约 2025 年 9 月的选型指南第 7 页把这一行的光谱范围写成 340 to 1100，λ=200 nm 是横线，λ=960 nm 写 0.62。型号后面没有星号。" +
          placeS1337,
      ]),
      page("S1337-1010BQ", "2015-10", part("S1337-1010BQ"), [
        s1337Page +
          "一级标题写 S1337-1010BQ。主图文件名是 k_s1227-1010bq_s1337-1010bq_pp_xx.jpg。name=\"description\" 和 og:description 都写 Features-High UV sensitivity: QE 75% (λ=200 nm)-Low capacitance。特性两条与 S1337-33BQ 相同。",
        "规格表感光面积 10 × 10 mm。封装 Ceramic，封装类别 --。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1100 nm。峰值 960 nm。光灵敏度典型 0.5 A/W。暗电流最大 200 pA。上升时间典型 3 μs。终端电容典型 1100 pF。噪声等效功率典型 1.8×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1337Measure +
          "光谱图文件名是 k_s1337-1010bq_sr_xx,0.jpg，和这一只的型号相同。外形图 data-asset 写成 KSPDA0111EB.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 37 行，newState 是 false。productName 写 Si photodiode。productExp 与 S1337-16BQ 相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1227-1010bq_s1337-1010bq_pp_xx.jpg。typeNameSort 写成 S01337-1010BQ，1010 前面没有再补零。类型的值和显示都写成 --。感光面积的值写成 10 × 10，显示写成 10 × 10 mm。光谱范围的值写成 190 to 1100，显示才补上 nm。光灵敏度 0.5 A/W。暗电流 200 pA。上升时间的值写成 3，显示写成 3 μs。截止频率是 --。终端电容 1100 pF。噪声等效功率的值写成 1.8×10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 239 KB。`,
        s1337SheetLead +
          "结构表这一只窗材料 Quartz，型号后面标 *。外形尺寸 15 × 16.5 mm、感光面积 10 × 10 mm、有效感光面积 100 印在 S1337-1010BQ 和 S1337-1010BR 中间。200 nm 光灵敏度最小 0.10 A/W、典型 0.12 A/W。短路电流写在这一行，最小 65 µA、典型 78 µA。暗电流最大 200 pA、上升时间 3 μs、终端电容 1100 pF、分流电阻最小 0.05 GΩ、典型 0.2 GΩ，印在两行中间，和 S1337-1010BR 共用。噪声等效功率 1.8 × 10<sup>-14</sup> W/Hz<sup>1/2</sup>。外形图号 KSPDA0111EB，与产品页资源名相同。图上感光面写 10 × 10。窗标 Quartz window。" +
          "约 2025 年 9 月的选型指南第 7 页把这一行的光谱范围写成 190 to 1100，λ=200 nm 写 0.12，λ=960 nm 写 0.5。暗电流 200、终端电容 1100 和感光面积 10 × 10 印在这一对中间。型号后面有星号。" +
          placeS1337,
      ]),
      page("S1337-1010BR", "2015-10", part("S1337-1010BR"), [
        s1337Page +
          "一级标题写 S1337-1010BR。主图文件名是 k_s1227-1010br_s1337-1010br_s12915-1010r_pp_xx.jpg。name=\"description\" 和 og:description 都写 Features-Low capacitance。特性只有一条：Low capacitance。",
        "规格表感光面积 10 × 10 mm。封装 Ceramic，封装类别 --。冷却 Non-cooled。反向电压最大 5 V。光谱范围 340 to 1100 nm。峰值 960 nm。光灵敏度典型 0.62 A/W。暗电流最大 200 pA。上升时间典型 3 μs。终端电容典型 1100 pF。噪声等效功率典型 1.5×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s1337Measure +
          "光谱图文件名是 KSPDB0306EA,0.jpg。外形图 data-asset 写成 KSPDA0112EB.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 38 行，newState 是 false。productName 写 Si photodiode。productExp 与 S1337-16BQ 相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1227-1010br_s1337-1010br_s12915-1010r_pp_xx.jpg。typeNameSort 写成 S01337-1010BR，1010 前面没有再补零。类型的值和显示都写成 --。感光面积的值写成 10 × 10，显示写成 10 × 10 mm。光谱范围的值写成 340 to 1100，显示才补上 nm。光灵敏度 0.62 A/W。暗电流 200 pA。上升时间的值写成 3，显示写成 3 μs。截止频率是 --。终端电容 1100 pF。噪声等效功率的值写成 1.5×10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 239 KB。`,
        s1337SheetLead +
          "结构表这一只窗材料 Resin potting，型号后面没有星号。外形尺寸、感光面积和有效感光面积与 S1337-1010BQ 共用。200 nm 光灵敏度是横线。短路电流写在这一行，最小 70 µA、典型 95 µA。暗电流、上升时间、终端电容和分流电阻与 S1337-1010BQ 共用。噪声等效功率 1.5 × 10<sup>-14</sup> W/Hz<sup>1/2</sup>。外形图号 KSPDA0112EB，与产品页资源名相同。图上感光面写 10 × 10。" +
          s1337Resin +
          "约 2025 年 9 月的选型指南第 7 页把这一行的光谱范围写成 340 to 1100，λ=200 nm 是横线，λ=960 nm 写 0.62。型号后面没有星号。" +
          placeS1337,
      ]),
    ],
  },

  {
    id: "s1787",
    date: "2022-05",
    companyId: "hamamatsu",
    category: "product",
    title: "S1787：滨松塑料封装低暗电流 Si 光电二极管",
    summary:
      "产品页没有写发布日期。三只共用这一页。手册文件名是 s1787_series_kspd1038e.pdf。pdf 信息里的 Title 是 Si photodiode S1787 series。末页写 Information described in this material is current as of May 2022。最后一行写 Cat. No. KSPD1038E03 May 2022 DN，记为约 2022 年 5 月。索引 newState 都是 false，是第 39 行到第 41 行。",
    applications: [],
    technologies: [],
    models: [
      page("S1787-04", "2022-05", part("S1787-04"), [
        s1787Page +
          "一级标题写 S1787-04。主图文件名是 k_s1787-04_pp_xx.jpg。正文写 S1787-04 is a family of plastic package photodiodes that offer low dark current，没有 The，family 用的是单数型号。手册写 The S1787 series is a family。name=\"description\" 和 og:description 都把正文和特性接在一起，levels 后面的句号和 Features 之间没有空格，Features 和连字符之间没有空格，连字符后面也没有空格：Features-For visible range。特性写 For visible range。相关产品轮播按 S1787-08、S1787-12 排，跳过当前型号。图注写 Si photodiode 再加型号。",
        "规格表感光面积 2.8 × 2.4 mm，× 是 U+00D7，两边有空格。封装 Plastic。封装类别 With filter。冷却 Non-cooled。反向电压最大 10 V。光谱范围 320 to 730 nm。峰值 560 nm。光灵敏度典型 0.3 A/W。暗电流最大 10 pA。上升时间典型 2.5 μs，μ 是 U+03BC。终端电容典型 700 pF。" +
          s1787Measure +
          "光谱图是 svg，文件名 KSPDB0124EB.svg，三只相同。目录名是 03_15_new_Product_graph_svg。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KSPDA0056EB.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。" +
          s1226Docs,
        `${indexIntro}这一行是第 39 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1787-04_pp_xx.jpg。typeNameSort 写成 S01787-0004。类型的值和显示都写成 --。感光面积的值写成 2.8 × 2.4，显示写成 2.8 × 2.4 mm。光谱范围的值写成 320 to 730，显示才补上 nm。光灵敏度 0.3 A/W。暗电流 10 pA。上升时间的值写成 2.5，显示写成 2.5 μs，μ 是 U+03BC。截止频率的值和显示都写成 --。终端电容 700 pF。噪声等效功率的值和显示都写成 --。封装的值和显示都写成 Plastic。封装类别的值写成 With，显示写成 With filter。冷却的值和显示都写成 Non-cooled。手册标 467 KB。索引地址 ${index}。其余两只放在同一页。`,
        s1787SheetLead +
          "结构表这一只窗材料 V，visual-compensation filter。产品页封装类别写成 With filter。手册结构表感光面积写成 2.4 × 2.8，外形图和产品页写成 2.8 × 2.4。λp 光灵敏度 0.3 A/W。GaP LED 560 nm 是 0.3 A/W。He-Ne laser 633 nm 是 0.19 A/W。红外灵敏度比 10%。短路电流 0.65 µA，温度系数 -0.01 %/°C。暗电流、上升时间、终端电容和分流电阻与 S1787-08 共用中间那一栏。外形图号 KSPDA0056EB，与产品页资源名相同。" +
          `${guide}第 13 页标题写 Si photodiodes for general photometry/visible range，小标题写 For visible range，下面写 With visual-sensitive compensation filter。这一行光谱范围 320 to 730，峰值 560，λ=λp 写 0.3，暗电流 10，感光面积写成 2.4 × 2.8，封装 Plastic。光谱图号 KSPDB0277EE，图题方括号写 S1787-04, S16838-01MS，方括号内侧各有两个 U+2005。图注写 (Typ. Ta=25 ˚C)，˚ 是 U+02DA。手册图号是 KSPDB0124EB。同一页还有 S16838-01MS，是别的前缀，没有放进这一页。页脚页码写 13 / 46。` +
          placeS1787,
      ]),
      page("S1787-08", "2022-05", part("S1787-08"), [
        s1787Page +
          "一级标题写 S1787-08。主图文件名是 k_s1787-08_-12_pp_xx.jpg，08 和 -12 之间有一个下划线。正文写 The S1787-08 is a plastic package photodiode that offers low dark current，photodiode 是单数，offers 有 s。手册写 family of plastic package photodiodes that offer，offer 没有 s。name=\"description\" 和 og:description 都写 Features-For visible to IR range，Features 和连字符之间没有空格，连字符后面也没有空格。特性写 For visible to IR range。相关产品轮播按 S1787-04、S1787-12 排，跳过当前型号。",
        "规格表感光面积 2.8 × 2.4 mm。封装 Plastic。封装类别 --。冷却 Non-cooled。反向电压最大 10 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.58 A/W。暗电流最大 10 pA。上升时间典型 2.5 μs。终端电容典型 700 pF。" +
          s1787Measure +
          "光谱图文件名仍是 KSPDB0124EB.svg。外形图 data-asset 仍是 KSPDA0056EB.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 40 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1787-08_-12_pp_xx.jpg。typeNameSort 写成 S01787-0008。类型的值和显示都写成 --。感光面积的值写成 2.8 × 2.4，显示写成 2.8 × 2.4 mm。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.58 A/W。暗电流 10 pA。上升时间的值写成 2.5，显示写成 2.5 μs。截止频率是 --。终端电容 700 pF。噪声等效功率是 --。封装 Plastic。封装类别的值和显示都写成 --。冷却 Non-cooled。手册标 467 KB。`,
        s1787SheetLead +
          "结构表这一只窗材料 R，resin coating。产品页封装类别是 --，没有写成 With filter。λp 光灵敏度 0.58 A/W。GaP LED 560 nm 是 0.33 A/W。He-Ne laser 633 nm 是 0.38 A/W。短路电流 5.6 µA。暗电流温度系数 1.12 times/°C 写在这一行。红外灵敏度比的横线和短路电流温度系数 0.1 印在这一只和 S1787-12 中间。暗电流、上升时间、终端电容和分流电阻与 S1787-04 共用中间那一栏。" +
          `${guide}第 14 页小标题写 For visible to near IR range。说明写 These photodiodes have sensitivity in the visible to near infrared range.。这一行写光谱范围 320 to 1100，峰值 960，λ=λp 写 0.58，暗电流 10，封装 Plastic。感光面积 2.4 × 2.8 印在 S1787-08 和 S2833-01 中间。光谱图号 KSPDB0286EF，图题还写 S4011-06DS、S2833-01/-04、S16765-01MS、S16838-02MS 和 S16840-02MS。图注写 (Typ. Ta=25 ˚C)，˚ 是 U+02DA。手册图号是 KSPDB0124EB。这些是别的前缀，没有放进这一页。页脚页码写 14 / 46。` +
          placeS1787,
      ]),
      page("S1787-12", "2022-05", part("S1787-12"), [
        s1787Page +
          "一级标题写 S1787-12。主图文件名与 S1787-08 相同，是 k_s1787-08_-12_pp_xx.jpg。正文写 The S1787-12 is a plastic package photodiode that offers low dark current，photodiode 是单数，offers 有 s。手册写 family of plastic package photodiodes that offer，offer 没有 s。name=\"description\" 和 og:description 都写 Features-For visible to near IR range。特性写 For visible to near IR range。相关产品轮播按 S1787-04、S1787-08 排，跳过当前型号。",
        "规格表感光面积 2.8 × 2.4 mm。封装 Plastic。封装类别 With filter。冷却 Non-cooled。反向电压最大 10 V。光谱范围 320 to 1000 nm。峰值 650 nm。光灵敏度典型 0.35 A/W。暗电流最大 20 pA。上升时间典型 0.5 μs。终端电容典型 200 pF。" +
          s1787Measure +
          "光谱图文件名仍是 KSPDB0124EB.svg。外形图 data-asset 仍是 KSPDA0056EB.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 41 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1787-08_-12_pp_xx.jpg。typeNameSort 写成 S01787-0012。类型的值和显示都写成 --。感光面积的值写成 2.8 × 2.4，显示写成 2.8 × 2.4 mm。光谱范围的值写成 320 to 1000，显示才补上 nm。光灵敏度 0.35 A/W。暗电流 20 pA。上升时间的值写成 0.5，显示写成 0.5 μs。截止频率是 --。终端电容 200 pF。噪声等效功率是 --。封装 Plastic。封装类别的值写成 With，显示写成 With filter。冷却 Non-cooled。手册标 467 KB。`,
        s1787SheetLead +
          "结构表这一只窗材料 I，infrared-cutting filter。产品页封装类别写成 With filter。λp 光灵敏度 0.35 A/W。GaP LED 560 nm 是 0.3 A/W。He-Ne laser 633 nm 是 0.34 A/W。短路电流 2.3 µA。暗电流最大 20 pA。上升时间 0.5 µs。终端电容 200 pF。分流电阻最小 1 GΩ、典型 10 GΩ。红外灵敏度比的横线和短路电流温度系数 0.1 与 S1787-08 共用中间那一栏。" +
          `${guide}第 14 页把这一只放在 S1787-08 前面。峰值 650、λ=λp 写 0.35、感光面积 2.4 × 2.8 写在 S1787-12 这一行。光谱范围 320 to 1000、暗电流 20 和封装 Plastic 印在 S1787-12 和 S4797-01 中间。光谱图号 KSPDB0279EH，图题方括号写 S1787-12, S4797-01，方括号内侧各有两个 U+2005。图注写 (Typ. Ta=25 ˚C)，˚ 是 U+02DA。手册图号是 KSPDB0124EB。S4797-01 是别的前缀，没有放进这一页。页脚页码写 14 / 46。` +
          placeS1787,
      ]),
    ],
  },

  {
    id: "s2281",
    date: "2025-03",
    companyId: "hamamatsu",
    category: "product",
    title: "S2281：滨松带 BNC 连接器的 Si 光电二极管",
    summary:
      "产品页没有写发布日期。三只共用这一页。手册文件名是 s2281_series_kspd1044e.pdf。pdf 信息里的 Title 是 Si photodiodes S2281 series。末页写 Information described in this material is current as of March, 2025。最后一行写 Cat. No. KSPD1044E06 Mar. 2025 DN，记为约 2025 年 3 月。索引 newState 都是 false，是第 42 行到第 44 行。",
    applications: [],
    technologies: [],
    models: [
      page("S2281", "2025-03", part("S2281"), [
        s2281Page +
          "一级标题写 S2281。主图文件名是 k_s2281_pp_xx.jpg。正文写 The S2281 is a Si photodiode sealed in a metal package with a BNC connector. This configuration allows easy connection to Hamamatsu C9329-01 photosensor amplifier. The large photosensitive area makes the S2281 well suited for optical power meters. Hamamatsu also provides E2573 BNC-BNC coaxial cable (length: 1 m) as an option.。手册写 The S2281 series，并写 the E2573。name=\"description\" 和 og:description 都把放大器写成 C9329，没有 -01，正文句号和 Features 之间没有空格，Features 和连字符之间没有空格，连字符后面有一个空格：Features- Metal package with BNC connector- High sensitivity- High reliability。相关产品轮播按 S2281-01、S2281-04 排，跳过当前型号。",
        "规格表感光面积 φ11.3 mm，φ 是 U+03C6。封装 Metal。封装类别 --。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1100 nm。峰值 960 nm。光灵敏度典型 0.5 A/W。暗电流最大 500 pA。上升时间典型 3 μs，μ 是 U+03BC。终端电容典型 1300 pF。噪声等效功率典型 1.8×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 是 U+00D7，两边没有空格。" +
          s2281Measure +
          "光谱图是 svg，data-asset 写成 KSPDB0090EA.svg，三只相同。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kspdb0090ea.svg。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KSPDA0080EA.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kspda0080ea.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 42 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s2281_pp_xx.jpg。typeNameSort 写成 S02281-0000。类型的值和显示都写成 --。感光面积的值写成 φ11.3，显示写成 φ11.3 mm。光谱范围的值写成 190 to 1100，显示才补上 nm。光灵敏度 0.5 A/W。暗电流 500 pA。上升时间的值写成 3，显示写成 3 μs，μ 是 U+03BC。截止频率的值和显示都写成 --。终端电容 1300 pF。噪声等效功率的值写成 1.8×10<sup>-14</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装的值和显示都写成 Metal。封装类别的值和显示都写成 --。冷却的值和显示都写成 Non-cooled。手册标 399 KB。索引地址 ${index}。其余两只放在同一页。`,
        s2281SheetLead +
          "结构表这一只感光面积尺寸 ϕ11.3，有效感光面积 100 mm2。λp 是 960 nm。λp 光灵敏度 0.5 A/W。短路电流最小 64 µA、典型 80 µA。暗电流典型 50 pA、最大 500 pA。分流电阻最小 20 MΩ、典型 200 MΩ。上升时间 3 µs。终端电容 1300 pF。噪声等效功率 1.8 × 10<sup>-14</sup> W/Hz<sup>1/2</sup>。" +
          `${guide}第 8 页标题写 Si photodiodes for precision photometry，小标题写 For UV to near IR range。说明写 They are suitable for low-light-level detection in analysis and the like.。这一只型号后面是 *1 *2。光谱范围 190 to 1100、λ=200 nm 写 0.12、λ=960 nm 写 0.5、暗电流 500、终端电容 1300，印在 S2281 和 S2281-04 中间，没有印手册里的最小 0.10。感光面积写成 ϕ11.3，ϕ 是 U+03D5。封装 With BNC connector 拆成两行。光谱图号 KSPDB0422EB，图题方括号写 S2281 series，方括号内侧各有两个 U+2005。图注写 (Typ. Ta=25 °C)，° 是 U+00B0。曲线标 S2281-01 和 S2281/-04。手册图号是 KSPDB0090EA。同一页上方 S1337-21 的图号是 KSPDB0421EB，是别的前缀，没有放进这一页。注 *1 写 Refer to “Precautions against UV light exposure (P.45).”。注 *2 写 Weak photocurrent can be amplified with low noise by connecting to the photosensor amplifier C9329-01 (using BNC-BNC coaxial cable E2573).。页脚页码写 8 / 46。` +
          placeS2281,
      ]),
      page("S2281-01", "2025-03", part("S2281-01"), [
        s2281Page +
          "一级标题写 S2281-01。主图文件名与 S2281 相同，是 k_s2281_pp_xx.jpg。正文写 The S2281-01 is a Si photodiode sealed in a metal package with a BNC connector. This configuration allows easy connection to Hamamatsu C9329-01 photosensor amplifier (S2281-01 has a large terminal capacitance which may cause a gain peaking to occur when C9329-01 is used with the gain set to the \"M\" range.). The large photosensitive area makes the S2281-01 well suited for optical power meters. Hamamatsu also provides E2573 BNC-BNC coaxial cable (length: 1 m) as an option.。括号里的 S2281-01 前面没有 The，放大器写 C9329-01。M 两边是直引号。手册写 The S2281-01，放大器写 the C9329-01，M 两边是弯引号。name=\"description\" 和 og:description 把放大器写成 C9329，没有 -01，括号里也写成 when C9329 is used，M 写成 &#34;。Features 仍接在 option. 后面，没有空格。相关产品轮播按 S2281、S2281-04 排，跳过当前型号。",
        "规格表感光面积 φ11.3 mm。封装 Metal。封装类别 --。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1000 nm。峰值 720 nm。光灵敏度典型 0.36 A/W。暗电流最大 300 pA。上升时间典型 7 μs。终端电容典型 3200 pF。噪声等效功率典型 8.6×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s2281Measure +
          "测量条件仍写 Photosensitivity: λ=960 nm，峰值栏是 720 nm。光谱图 data-asset 仍是 KSPDB0090EA.svg。外形图 data-asset 仍是 KSPDA0080EA.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 43 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s2281_pp_xx.jpg。typeNameSort 写成 S02281-0001。类型的值和显示都写成 --。感光面积的值写成 φ11.3，显示写成 φ11.3 mm。光谱范围的值写成 190 to 1000，显示才补上 nm。光灵敏度 0.36 A/W。暗电流 300 pA。上升时间的值写成 7，显示写成 7 μs。截止频率是 --。终端电容 3200 pF。噪声等效功率的值写成 8.6×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal。封装类别 --。冷却 Non-cooled。手册标 399 KB。`,
        s2281SheetLead +
          "结构表这一只感光面积尺寸与 S2281 相同，ϕ11.3，有效感光面积 100 mm2。峰值 720 nm。λp 光灵敏度 0.36 A/W。短路电流最小 32 µA、典型 40 µA。暗电流典型 6 pA、最大 300 pA。分流电阻最小 30 MΩ、典型 1700 MΩ。上升时间 7 µs。终端电容 3200 pF。噪声等效功率 8.6 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>。" +
          `${guide}第 9 页小标题仍写 For UV to near IR range，类型写 IR sensitivity suppressed type。说明写 These Si photodiodes have suppressed sensitivity in the infrared range and are suitable for low-light-level detection in analysis and the like.。这一行光谱范围 190 to 1000，λ=200 nm 写 0.12，没有印手册里的最小 0.10，λ=720 nm 写 0.36。暗电流 300。终端电容 3200。感光面积 ϕ11.3。型号后面只有一个星号。封装 With BNC 印在型号上一行，connector 印在型号下一行。注写 Refer to “Precautions against UV light exposure (P.45).”。光谱图号 KSPDB0308EA，图题方括号写 S1226-BK, S1227-BR。S2281-01 的曲线标在第 8 页 KSPDB0422EB 上。S1226 和 S1227 是别的前缀，没有放进这一页。页脚页码写 9 / 46。` +
          placeS2281,
      ]),
      page("S2281-04", "2025-03", part("S2281-04"), [
        s2281Page +
          "一级标题写 S2281-04。主图文件名是 k_s2281-04_pp_xx.jpg。正文写 The S2281-04 is a Si photodiode sealed in a metal package with a BNC connector. This configuration allows easy connection to Hamamatsu C9329-01 photosensor amplifier. The large photosensitive area makes S2281-04 well suited for optical power meters. Hamamatsu also provides E2573 BNC-BNC coaxial cable (length: 1 m) as an option.。makes 和型号之间没有 the。name=\"description\" 和 og:description 同样没有 the，并把放大器写成 C9329，没有 -01。Features 仍接在 option. 后面，没有空格。相关产品轮播按 S2281、S2281-01 排，跳过当前型号。",
        "规格表感光面积 φ7.98 mm。封装 Metal。封装类别 --。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1100 nm。峰值 960 nm。光灵敏度典型 0.5 A/W。暗电流最大 500 pA。上升时间典型 3 μs。终端电容典型 1300 pF。噪声等效功率典型 1.8×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s2281Measure +
          "光谱图 data-asset 仍是 KSPDB0090EA.svg。外形图 data-asset 仍是 KSPDA0080EA.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 44 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s2281-04_pp_xx.jpg。typeNameSort 写成 S02281-0004。类型的值和显示都写成 --。感光面积的值写成 φ7.98，显示写成 φ7.98 mm。光谱范围的值写成 190 to 1100，显示才补上 nm。光灵敏度 0.5 A/W。暗电流 500 pA。上升时间的值写成 3，显示写成 3 μs。截止频率是 --。终端电容 1300 pF。噪声等效功率的值写成 1.8×10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal。封装类别 --。冷却 Non-cooled。手册标 399 KB。`,
        s2281SheetLead +
          "结构表这一只感光面积尺寸 ϕ7.98，有效感光面积 50 mm2。峰值 960 nm。λp 光灵敏度 0.5 A/W。短路电流最小 32 µA、典型 40 µA。暗电流典型 50 pA、最大 500 pA。分流电阻最小 20 MΩ、典型 200 MΩ。上升时间 3 µs。终端电容 1300 pF。噪声等效功率 1.8 × 10<sup>-14</sup> W/Hz<sup>1/2</sup>。200 nm 最小 0.10 A/W、典型 0.12 A/W 与另外两只相同。" +
          `${guide}第 8 页把这一只放在 S2281 下面，型号后面也是 *1 *2。感光面积写成 ϕ7.98。光谱范围、λ=200 nm 的 0.12、λ=960 nm 的 0.5、暗电流 500 和终端电容 1300 与 S2281 印在中间，没有再写一遍。` +
          placeS2281,
      ]),
    ],
  },

  {
    id: "s2386",
    date: "2019-04",
    companyId: "hamamatsu",
    category: "product",
    title: "S2386：滨松可见到近红外通用测光 Si 光电二极管",
    summary:
      "产品页没有写发布日期。六只共用这一页。手册文件名是 s2386_series_kspd1035e.pdf。pdf 信息里的 Title 是 Si photodiode S2386 series。末页写 Information described in this material is current as of April 2019。最后一行写 Cat. No. KSPD1035E09 Apr. 2019 DN，记为约 2019 年 4 月。索引 newState 都是 false，是第 45 行到第 50 行。",
    applications: [],
    technologies: [],
    models: [
      page("S2386-5K", "2019-04", part("S2386-5K"), [
        s2386Page +
          "一级标题写 S2386-5K。主图文件名是 k_s1226-5bk_s1336-5bk_pp_xx.jpg，文件名写的是 S1226 和 S1336。相关产品轮播按 S2386-18K、S2386-18L、S2386-44K 排，跳过当前型号，没有列出另外两只。",
        "规格表感光面积 2.4 × 2.4 mm，× 是 U+00D7，两边有空格。封装 Metal，封装类别 TO-5。冷却 Non-cooled。反向电压最大 30 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.6 A/W。暗电流最大 5 pA。上升时间典型 1.8 μs，μ 是 U+03BC。终端电容典型 730 pF。噪声等效功率典型 9.6×10<sup>-16</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，× 是 U+00D7。" +
          s2386Measure +
          "光谱图是 svg，data-asset 写成 KSPDB0110EB.svg，六只相同。目录名是 03_15_new_Product_graph_svg。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KSPDA0192EC.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。" +
          s1226Docs,
        `${indexIntro}这一行是第 45 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-5bk_s1336-5bk_pp_xx.jpg。typeNameSort 写成 S02386-0005K。类型的值和显示都写成 --。感光面积的值写成 2.4 × 2.4，显示写成 2.4 × 2.4 mm。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.6 A/W。暗电流 5 pA。上升时间的值写成 1.8，显示写成 1.8 μs，μ 是 U+03BC。截止频率是 --。终端电容 730 pF。噪声等效功率的值写成 9.6×10<sup>-16</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-5。冷却 Non-cooled。手册标 762 KB。索引地址 ${index}。其余五只放在同一页。`,
        s2386SheetLead +
          "结构表这一只外形 (3)/K，窗材料硼硅玻璃。封装没有单独印在这一行，TO-5 印在 S2386-44K 那一行。感光面积 2.4 × 2.4 mm。短路电流最小 4.4 μA、典型 6.0 μA。暗电流最大 5 pA。上升时间 1.8 μs。终端电容 730 pF。分流电阻最小 2 GΩ、典型 50 GΩ。噪声等效功率 9.6 × 10<sup>-16</sup> W/Hz<sup>1/2</sup>。外形图 (3) 图号 KSPDA0192ED，产品页资源名是 KSPDA0192EC。图上感光面写 2.4 × 2.4。感光面中心对管帽中心写成 -0.3≤X≤+0.3，-0.3≤Y≤+0.3。引线写成 0.45。" +
          `${guide}第 11 页标题写 Si photodiodes for precision photometry，小标题写 For visible to near IR range。说明写 These have sensitivity in the visible to infrared region, and achieve high sensitivity in the near infrared region.。这一行文本层以 1 开头，再写 S2386-5K。暗电流 5，终端电容 730，感光面积 2.4 × 2.4。封装没有印在这一行。下一行文本层以 2 开头，再写 320 to 1100 和 0.6，六只共用。页脚页码写 11 / 46。光谱图号 KSPDB0272EE。图注一处写 (Typ. Ta=25 °C)，° 是 U+00B0，另一处写 (Typ. Ta=25 ˚C)，˚ 是 U+02DA。手册图号是 KSPDB0110EB。` +
          placeS2281,
      ]),
      page("S2386-8K", "2019-04", part("S2386-8K"), [
        s2386Page +
          "一级标题写 S2386-8K。主图文件名是 k_s1226-8bk_s1336-8bk_pp_xx.jpg。相关产品轮播按 S2386-18K、S2386-18L、S2386-44K 排，跳过当前型号。",
        "规格表感光面积 5.8 × 5.8 mm。封装 Metal，封装类别 TO-8。冷却 Non-cooled。反向电压最大 30 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.6 A/W。暗电流最大 50 pA。上升时间典型 10 μs。终端电容典型 4300 pF。噪声等效功率典型 2.1×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s2386Measure +
          "光谱图 data-asset 仍是 KSPDB0110EB.svg。外形图 data-asset 写成 KSPDA0194EC.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 46 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-8bk_s1336-8bk_pp_xx.jpg。typeNameSort 写成 S02386-0008K。类型的值和显示都写成 --。感光面积的值写成 5.8 × 5.8，显示写成 5.8 × 5.8 mm。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.6 A/W。暗电流 50 pA。上升时间的值写成 10，显示写成 10 μs。截止频率是 --。终端电容 4300 pF。噪声等效功率的值写成 2.1×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-8。冷却 Non-cooled。手册标 762 KB。`,
        s2386SheetLead +
          "结构表这一只外形 (6)/K，窗材料硼硅玻璃。封装 TO-8。感光面积 5.8 × 5.8 mm。短路电流最小 26 μA、典型 33 μA。暗电流最大 50 pA。上升时间 10 μs。终端电容 4300 pF。分流电阻最小 0.2 GΩ、典型 10 GΩ。噪声等效功率 2.1 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>。外形图 (6) 图号 KSPDA0194ED，产品页资源名是 KSPDA0194EC。图上感光面写 5.8 × 5.8。图上写 Index mark ( 1.4)，左括号后面有一个空格。感光面中心对管帽中心写成 -0.315≤X≤+0.485，-0.4≤Y≤+0.4。引线写成 0.45。" +
          `${guide}第 11 页这一行暗电流 50，终端电容 4300，感光面积 5.8 × 5.8，封装 TO-8。` +
          placeS2281,
      ]),
      page("S2386-18K", "2019-04", part("S2386-18K"), [
        s2386Page +
          "一级标题写 S2386-18K。主图文件名是 k_s1226-18bk_s1336-18bk_pp_xx.jpg。相关产品轮播按 S2386-18L、S2386-44K、S2386-45K 排，跳过当前型号。S2386-45K 那张图的文件名仍是 k_s1226-44bk_s1336-44bk_pp_xx.jpg。",
        "规格表感光面积 1.1 × 1.1 mm。封装 Metal，封装类别 TO-18。冷却 Non-cooled。反向电压最大 30 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.6 A/W。暗电流最大 2 pA。上升时间典型 0.4 μs。终端电容典型 140 pF。噪声等效功率典型 6.8×10<sup>-16</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s2386Measure +
          "光谱图 data-asset 仍是 KSPDB0110EB.svg。外形图 data-asset 写成 KSPDA0191ED.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 47 行，newState 是 false。productName 写 Si photodiode。productExp 写 Visible to near IR sensitivity, general-purpose photometry，和二级标题不同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-18bk_s1336-18bk_pp_xx.jpg。typeNameSort 写成 S02386-0018K。类型的值和显示都写成 --。感光面积的值写成 1.1 × 1.1，显示写成 1.1 × 1.1 mm。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.6 A/W。暗电流 2 pA。上升时间的值写成 0.4，显示写成 0.4 μs。截止频率是 --。终端电容 140 pF。噪声等效功率的值写成 6.8×10<sup>-16</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-18。冷却 Non-cooled。手册标 762 KB。`,
        s2386SheetLead +
          "结构表这一只外形 (1)/K，窗材料硼硅玻璃。封装 TO-18 和感光面积 1.1 × 1.1 mm 印在这一只和 S2386-18L 中间。短路电流最小 1 μA、典型 1.3 μA。暗电流最大 2 pA、上升时间 0.4 μs、终端电容 140 pF、分流电阻最小 5 GΩ、典型 100 GΩ、噪声等效功率 6.8 × 10<sup>-16</sup> W/Hz<sup>1/2</sup>，印在两行中间，和 S2386-18L 共用。外形图 (1) 图号 KSPDA0191ED，与产品页资源名相同。图上感光面写 Photosensitive area 1.1 × 1.1，另写 Photosensitive surface。感光面中心对管帽中心写成 -0.3≤X≤+0.3，-0.3≤Y≤+0.3。引线写成 0.45。" +
          `${guide}第 11 页暗电流 2、终端电容 140、感光面积 1.1 × 1.1 和封装 TO-18 印在 S2386-18K 和 S2386-18L 中间。` +
          placeS2281,
      ]),
      page("S2386-18L", "2019-04", part("S2386-18L"), [
        s2386Page +
          "一级标题写 S2386-18L。主图文件名是 k_s2386-18l_pp_xx.jpg。相关产品轮播按 S2386-18K、S2386-44K、S2386-45K 排，跳过当前型号。",
        "规格表感光面积 1.1 × 1.1 mm。封装 Metal。封装类别写成 TO-18，后面是 br，再写 with lens。冷却 Non-cooled。反向电压最大 30 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.6 A/W。暗电流最大 2 pA。上升时间典型 0.4 μs。终端电容典型 140 pF。噪声等效功率典型 6.8×10<sup>-16</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s2386Measure +
          "光谱图 data-asset 仍是 KSPDB0110EB.svg。外形图 data-asset 写成 KSPDA0048EF.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 48 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s2386-18l_pp_xx.jpg。typeNameSort 写成 S02386-0018L。类型的值和显示都写成 --。感光面积的值写成 1.1 × 1.1，显示写成 1.1 × 1.1 mm。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.6 A/W。暗电流 2 pA。上升时间的值写成 0.4，显示写成 0.4 μs。截止频率是 --。终端电容 140 pF。噪声等效功率的值写成 6.8×10<sup>-16</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal。封装类别的值写成 TO-18<br>with，显示写成 TO-18<br>with lens。冷却 Non-cooled。手册标 762 KB。`,
        s2386SheetLead +
          "结构表这一只外形 (2)/L，窗材料是带透镜的硼硅玻璃。封装和感光面积与 S2386-18K 共用。短路电流最小 4 μA、典型 6.5 μA。暗电流、上升时间、终端电容、分流电阻和噪声等效功率与 S2386-18K 共用中间那一栏。外形图 (2) 图号 KSPDA0048EF，与产品页资源名相同。图上感光面写 Active area 1.1 × 1.1，另写 Photosensitive surface。引线那一行文本层写成 ġġġıįĵĶ，ġ 是 U+0121，ı 是 U+0131，į 是 U+012F，ĵ 是 U+0135，Ķ 是 U+0136，没有写成 0.45。感光面中心对管帽中心写成 -0.3≤X≤+0.3，-0.3≤Y≤+0.3。" +
          `${guide}第 11 页这一行没有再写暗电流、终端电容、感光面积和封装，和 S2386-18K 共用中间那一栏。指南没有写 with lens。` +
          placeS2281,
      ]),
      page("S2386-44K", "2019-04", part("S2386-44K"), [
        s2386Page +
          "一级标题写 S2386-44K。主图文件名是 k_s1226-44bk_s1336-44bk_pp_xx.jpg。相关产品轮播按 S2386-18K、S2386-18L、S2386-45K 排，跳过当前型号。",
        "规格表感光面积 3.6 × 3.6 mm。封装 Metal，封装类别 TO-5。冷却 Non-cooled。反向电压最大 30 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.6 A/W。暗电流最大 20 pA。上升时间典型 3.6 μs。终端电容典型 1600 pF。噪声等效功率典型 1.4×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s2386Measure +
          "光谱图 data-asset 仍是 KSPDB0110EB.svg。外形图 data-asset 写成 KSPDA0193EC.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 49 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-44bk_s1336-44bk_pp_xx.jpg。typeNameSort 写成 S02386-0044K。类型的值和显示都写成 --。感光面积的值写成 3.6 × 3.6，显示写成 3.6 × 3.6 mm。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.6 A/W。暗电流 20 pA。上升时间的值写成 3.6，显示写成 3.6 μs。截止频率是 --。终端电容 1600 pF。噪声等效功率的值写成 1.4×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-5。冷却 Non-cooled。手册标 762 KB。`,
        s2386SheetLead +
          "结构表这一只外形 (4)/K，窗材料硼硅玻璃。封装 TO-5 印在这一行。感光面积 3.6 × 3.6 mm。短路电流最小 9.6 μA、典型 12 μA。暗电流最大 20 pA。上升时间 3.6 μs。终端电容 1600 pF。分流电阻最小 0.5 GΩ。典型分流电阻 25 GΩ 和噪声等效功率 1.4 × 10<sup>-15</sup> W/Hz<sup>1/2</sup> 印在这一只和 S2386-45K 中间。外形图 (4) 图号 KSPDA0193ED，产品页资源名是 KSPDA0193EC。图上感光面写 3.6 × 3.6。感光面中心对管帽中心写成 -0.6≤X≤0，0 前面没有加号，下一行 -0.3≤Y≤+0.3。引线写成 0.45。" +
          `${guide}第 11 页这一行暗电流 20，终端电容 1600，感光面积 3.6 × 3.6，封装 TO-5。` +
          placeS2281,
      ]),
      page("S2386-45K", "2019-04", part("S2386-45K"), [
        s2386Page +
          "一级标题写 S2386-45K。主图文件名与 S2386-44K 相同，是 k_s1226-44bk_s1336-44bk_pp_xx.jpg。相关产品轮播按 S2386-18K、S2386-18L、S2386-44K 排，跳过当前型号。",
        "规格表感光面积 3.9 × 4.6 mm。封装 Metal，封装类别 TO-5。冷却 Non-cooled。反向电压最大 30 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.6 A/W。暗电流最大 30 pA。上升时间典型 5.5 μs。终端电容典型 2300 pF。噪声等效功率典型 1.4×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s2386Measure +
          "光谱图 data-asset 仍是 KSPDB0110EB.svg。外形图 data-asset 写成 KSPDA0178EE,0.svg，逗号在文件名里。coreimg 路径把逗号写成 %2C，文件名是小写 kspda0178ee%2C0.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 50 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-44bk_s1336-44bk_pp_xx.jpg。typeNameSort 写成 S02386-0045K。类型的值和显示都写成 --。感光面积的值写成 3.9 × 4.6，显示写成 3.9 × 4.6 mm。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.6 A/W。暗电流 30 pA。上升时间的值写成 5.5，显示写成 5.5 μs。截止频率是 --。终端电容 2300 pF。噪声等效功率的值写成 1.4×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-5。冷却 Non-cooled。手册标 762 KB。`,
        s2386SheetLead +
          "结构表这一只外形 (5)/K，窗材料硼硅玻璃。封装没有再写，TO-5 印在 S2386-44K 那一行。感光面积 3.9 × 4.6 mm。短路电流最小 12 μA、典型 17 μA。暗电流最大 30 pA。上升时间 5.5 μs。终端电容 2300 pF。分流电阻最小 0.3 GΩ。典型分流电阻和噪声等效功率与 S2386-44K 共用中间那一栏。外形图 (5) 图号 KSPDA0178EF，产品页资源名是 KSPDA0178EE,0。图上感光面写 3.9 × 4.6。感光面中心对管帽中心写成 -0.7≤X≤ - 0.1，减号两边各有一个空格，下一行 -0.3≤Y≤+0.3。引线写成 0.45。" +
          `${guide}第 11 页这一行暗电流 30，终端电容 2300，感光面积 3.9 × 4.6。封装没有再写。` +
          placeS2281,
      ]),
    ],
  },

  {
    id: "s2387",
    date: "2022-07",
    companyId: "hamamatsu",
    category: "product",
    title: "S2387：滨松可见到红外通用测光 Si 光电二极管",
    summary:
      "产品页没有写发布日期。四只共用这一页。产品页写 Not recommended for new designs，并推荐后继系列 S12915。手册文件名是 s2387_series_kspd1033e.pdf。pdf 信息里的 Title 是 Si photodiodes S2387 series。末页写 Information described in this material is current as of July 2022。最后一行写 Cat. No. KSPD1033E06 Jul. 2022 DN，记为约 2022 年 7 月。索引 newState 都是 false，是第 51 行到第 54 行。",
    applications: [],
    technologies: [],
    models: [
      page("S2387-16R", "2022-07", part("S2387-16R"), [
        s2387Page +
          "一级标题写 S2387-16R。主图 src 写成 k_s1227-16br_s1337-16br_s12915-16r_pp.xx.jpg.thumb.252.252.jpg，pp 和 xx 之间是句点。正文写 S2387-16R: Not recommended for new designs. 下一行写 We recommend the successor, S12915 series when purchasing a new product. 再下一行写 For more information, refer to the following webpage.。name=\"description\" 和 og:description 都没有第一句，把 product. 和 For 接在一起，中间没有空格，句末再写 Si photodiode S12915 Series - Successor to S2387 series S12915-16R，Series 的 S 是大写。产品详情链接写 /jp/en/product/optical-sensors/photodiodes/si-photodiodes/S12915-16R.html，target 是 _blank。",
        "产品页没有规格表。索引这一行感光面积写成 5.9 × 1.1 mm，× 是 U+00D7。封装 Ceramic，封装类别 --。冷却 Non-cooled。光谱范围 340 to 1100 nm。光灵敏度 0.58 A/W。暗电流 5 pA。上升时间 1.8 μs，μ 是 U+03BC。终端电容 730 pF。噪声等效功率 9.9×10<sup>-16</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。",
        `${indexIntro}这一行是第 51 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1227-16br_s1337-16br_s12915-16r_pp.xx.jpg。typeNameSort 写成 S02387-0016R。类型的值和显示都写成 --。感光面积的值写成 5.9 × 1.1，显示写成 5.9 × 1.1 mm。光谱范围的值写成 340 to 1100，显示才补上 nm。光灵敏度 0.58 A/W。暗电流 5 pA。上升时间的值写成 1.8，显示写成 1.8 μs，μ 是 U+03BC。截止频率是 --。终端电容 730 pF。噪声等效功率的值写成 9.9×10<sup>-16</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 523 KB。索引地址 ${index}。其余三只放在同一页。`,
        s2387SheetLead +
          "结构表这一只外形尺寸 2.7 × 15 mm，感光面积 1.1 × 5.9 mm，有效感光面积 6.4 mm2。索引把感光面积写成 5.9 × 1.1。短路电流最小 4.4 µA、典型 6.0 µA。暗电流最大 5 pA、上升时间 1.8 µs、终端电容 730 pF、分流电阻最小 2 GΩ、典型 50 GΩ、噪声等效功率 9.9 × 10-16，印在这一只和 S2387-33R 中间。外形图题写 Dimensional outline (S1337-16BR, S2387-16R, unit: mm)。图号 KSPDA0106EB。图上感光面写 1.1 × 5.9。图上还有 Hole 和 (2 ×) 0.8。" +
          `${guide}第 11 页列出 S2386，第 12 页列出 S12915-16R、S12915-33R、S12915-66R 和 S12915-1010R，没有写出 S2387。第 12 页页脚写 12 / 46。S12915-16R 的感光面积写成 1.0 × 6.0，光灵敏度写成 0.64。图题方括号写 S12915 series，方括号内侧各有两个 U+2005。图号 KSPDB0363EA。` +
          placeS2387,
      ]),
      page("S2387-33R", "2022-07", part("S2387-33R"), [
        s2387Page +
          "一级标题写 S2387-33R。主图 src 写成 k_s1227-33br_s1337-33br_s12915-33r_pp_xx.jpg.thumb.252.252.jpg。正文把型号写成 S2387-33R。name=\"description\" 和 og:description 句末写 S12915-33R。产品详情链接写 /jp/en/product/optical-sensors/photodiodes/si-photodiodes/S12915-33R.html，target 是 _blank。",
        "产品页没有规格表。索引这一行感光面积写成 2.4 × 2.4 mm。封装 Ceramic，封装类别 --。冷却 Non-cooled。光谱范围 340 to 1100 nm。光灵敏度 0.58 A/W。暗电流 5 pA。上升时间 1.8 μs。终端电容 730 pF。噪声等效功率 9.9×10<sup>-16</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。",
        `${indexIntro}这一行是第 52 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1227-33br_s1337-33br_s12915-33r_pp_xx.jpg。typeNameSort 写成 S02387-0033R。类型的值和显示都写成 --。感光面积的值写成 2.4 × 2.4，显示写成 2.4 × 2.4 mm。光谱范围的值写成 340 to 1100，显示才补上 nm。光灵敏度 0.58 A/W。暗电流 5 pA。上升时间的值写成 1.8，显示写成 1.8 μs。截止频率是 --。终端电容 730 pF。噪声等效功率的值写成 9.9×10<sup>-16</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 523 KB。`,
        s2387SheetLead +
          "结构表这一只外形尺寸 6 × 7.6 mm，感光面积 2.4 × 2.4 mm，有效感光面积 5.7 mm2。短路电流最小 4.4 µA、典型 5.8 µA。暗电流、上升时间、终端电容、分流电阻和噪声等效功率与 S2387-16R 共用中间那一栏。外形图题写 Dimensional outline (S1337-33BR, S2387-33R, unit: mm)。图号 KSPDA0108EB。图上感光面写 2.4 × 2.4。" +
          `${guide}第 12 页 S12915-33R 的感光面积写成 2.4 × 2.4，终端电容写成 680。这一页没有写出 S2387-33R。` +
          placeS2387,
      ]),
      page("S2387-66R", "2022-07", part("S2387-66R"), [
        s2387Page +
          "一级标题写 S2387-66R。主图 src 写成 k_s1227-66br_s1337-66br_s12915-66r_pp_xx.jpg.thumb.252.252.jpg。正文把型号写成 S2387-66R。name=\"description\" 和 og:description 句末写 S12915-66R。产品详情链接写 /jp/en/product/optical-sensors/photodiodes/si-photodiodes/S12915-66R.html，target 是 _blank。",
        "产品页没有规格表。索引这一行感光面积写成 5.8 × 5.8 mm。封装 Ceramic，封装类别 --。冷却 Non-cooled。光谱范围 340 to 1100 nm。光灵敏度 0.58 A/W。暗电流 50 pA。上升时间 10 μs。终端电容 4300 pF。噪声等效功率 2.2×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。",
        `${indexIntro}这一行是第 53 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1227-66br_s1337-66br_s12915-66r_pp_xx.jpg。typeNameSort 写成 S02387-0066R。类型的值和显示都写成 --。感光面积的值写成 5.8 × 5.8，显示写成 5.8 × 5.8 mm。光谱范围的值写成 340 to 1100，显示才补上 nm。光灵敏度 0.58 A/W。暗电流 50 pA。上升时间的值写成 10，显示写成 10 μs。截止频率是 --。终端电容 4300 pF。噪声等效功率的值写成 2.2×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 523 KB。`,
        s2387SheetLead +
          "结构表这一只外形尺寸 8.9 × 10.1 mm，感光面积 5.8 × 5.8 mm，有效感光面积 33 mm2。短路电流最小 24 µA、典型 31 µA。暗电流最大 50 pA。上升时间 10 µs。终端电容 4300 pF。分流电阻最小 0.2 GΩ、典型 10 GΩ。噪声等效功率文本层写成 2.2 × 10-15。外形图题写 Dimensional outline (S1337-66BR, S2387-66R, unit: mm)。图号 KSPDA0110EB。图上感光面写 5.8 × 5.8。" +
          `${guide}第 12 页 S12915-66R 的终端电容写成 4000，感光面积写成 5.8 × 5.8。暗电流 50 印在 S12915-33R 和 S12915-66R 中间。这一页没有写出 S2387-66R。` +
          placeS2387,
      ]),
      page("S2387-1010R", "2022-07", part("S2387-1010R"), [
        s2387Page +
          "一级标题写 S2387-1010R。主图 src 写成 k_s1227-1010br_s1337-1010br_s12915-1010r_pp_xx.jpg.thumb.252.252.jpg。正文把型号写成 S2387-1010R。name=\"description\" 和 og:description 句末写 S12915-1010R。产品详情链接写 /jp/en/product/optical-sensors/photodiodes/si-photodiodes/S12915-1010R.html，target 是 _blank。",
        "产品页没有规格表。索引这一行感光面积写成 10 × 10 mm。封装 Ceramic，封装类别 --。冷却 Non-cooled。光谱范围 340 to 1100 nm。光灵敏度 0.58 A/W。暗电流 200 pA。上升时间 33 μs。终端电容 12000 pF。噪声等效功率 3.1×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。",
        `${indexIntro}这一行是第 54 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1227-1010br_s1337-1010br_s12915-1010r_pp_xx.jpg。typeNameSort 写成 S02387-1010R，1010 前面没有再补零。类型的值和显示都写成 --。感光面积的值写成 10 × 10，显示写成 10 × 10 mm。光谱范围的值写成 340 to 1100，显示才补上 nm。光灵敏度 0.58 A/W。暗电流 200 pA。上升时间的值写成 33，显示写成 33 μs。截止频率是 --。终端电容 12000 pF。噪声等效功率的值写成 3.1×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 523 KB。`,
        s2387SheetLead +
          "结构表这一只外形尺寸 15 × 16.5 mm，感光面积 10 × 10 mm，有效感光面积 100 mm2。短路电流最小 68 µA、典型 91 µA。暗电流最大 200 pA。上升时间 33 µs。终端电容 12000 pF。分流电阻最小 0.05 GΩ、典型 5 GΩ。噪声等效功率文本层写成 3.1 × 10-15。外形图题写 Dimensional outline (S1337-1010BR, S2387-1010R, unit: mm)。图号 KSPDA0112EB。图上感光面写 10 × 10。" +
          `${guide}第 12 页 S12915-1010R 的终端电容写成 13000，感光面积写成 10 × 10。这一页没有写出 S2387-1010R。` +
          placeS2387,
      ]),
    ],
  },

  {
    id: "s2506",
    date: "2024-05",
    companyId: "hamamatsu",
    category: "product",
    title: "S2506：滨松塑料单列直插封装 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。两只共用这一页。手册文件名是 s2506-02_etc_kpin1048e.pdf。pdf 信息里的 Title 是 Si PIN photodiodes S2506/S6775/S6967 series。末页写 Information described in this material is current as of May 2024。最后一行写 Cat. No. KPIN1048E12，后面是两个空格，再写 May 2024 DN，记为约 2024 年 5 月。索引 newState 都是 false，是第 55 行和第 56 行。",
    applications: [],
    technologies: [],
    models: [
      page("S2506-02", "2024-05", part("S2506-02"), [
        s2506Page +
          "一级标题写 S2506-02。主图 src 写成 k_s2506-02_pp_xx.jpg.thumb.252.252.jpg。alt 写 s2506-02 product photo。正文写 S2506-02 is a Si PIN photodiode with large active areas, molded into a clear plastic SIP for detecting visible to near infrared range.。手册写 are，并写 clear or visible-cut。name=\"description\" 和 og:description 都把 range. 和 Features 接在一起，中间没有空格，Features 和连字符之间没有空格，连字符后面是一个空格：Features- Visible to near infrared range- Plastic package: 7 × 7.8 mm- Photosensitive area size: 2.77 × 2.77 mm。可见特性写在同一个 p 里，Features 是粗体，后面是 br。每条另起一行，行首是连字符，后面是一个普通空格：Visible to near infrared range、Plastic package: 7 × 7.8 mm、Photosensitive area size: 2.77 × 2.77 mm。相关产品轮播只列 S2506-04，图注写 Si PIN photodiode S2506-04，alt 写 Si photodiode product photo，文件名是 k_s2506-04_pp_xx.jpg。",
        "规格表感光面积 2.77 × 2.77 mm，× 是 U+00D7，两边有空格。封装 Plastic。封装类别 --。冷却 Non-cooled。反向电压最大 20 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.48 A/W。暗电流最大 10000 pA。截止频率典型 25 MHz。终端电容典型 15 pF。噪声等效功率典型 1.0×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，× 是 U+00D7。" +
          s2506Measure +
          "光谱图是 jpg，data-asset 写成 k_s2506-02_sr_xx,0.jpg，逗号在文件名里。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成小写 k-s2506-02-sr-xx%2C0.jpeg，下划线换成连字符。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KPINA0084EF.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kpina0084ef.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 55 行，newState 是 false。productName 写 Si PIN photodiode。productExp 与二级标题相同。thumbAlt 写 s2506-02 product photo。缩略图文件名是 k_s2506-02_pp_xx.jpg。typeNameSort 写成 S02506-0002。类型的值和显示都写成 --。感光面积的值写成 2.77 × 2.77，显示写成 2.77 × 2.77 mm。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.48 A/W。暗电流 10000 pA。上升时间的值和显示都写成 --。截止频率的值写成 25，显示写成 25 MHz。终端电容 15 pF。噪声等效功率的值写成 1.0×10<sup>-14</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Plastic，封装类别 --。冷却 Non-cooled。手册标 659 KB。索引地址 ${index}。另一只放在同一页。`,
        s2506SheetLead +
          "结构表这一只光谱范围 320 to 1100。660 nm 光灵敏度 0.4 A/W、780 nm 的 0.48 A/W、830 nm 的 0.5 A/W 写在这一行。短路电流 7.3 µA 写在这一行。峰值、λp 光灵敏度、暗电流、截止频率、终端电容和噪声等效功率与 S2506-04 共用中间那一栏。产品页光灵敏度 0.48 A/W 对得上 780 nm 这一列，测量条件也写 λ=780 nm。手册 λp 是 0.56 A/W。产品页暗电流只写最大 10000 pA，手册最大是 10 nA，典型是 0.1 nA。" +
          `${guide}第 17 页标题写 High-speed response Si PIN photodiodes。小标题写 Cutoff frequency，下一行写 10 MHz to less than 100 MHz。说明写 A wide variety of types are provided including a low-cost plastic package type and a visible-cut type.。这一行 λ=660 nm 写 0.4，λ=780 nm 写 0.48。截止频率 25、终端电容 15 和感光面积 2.77 × 2.77 印在 S2506-02 和 S2506-04 中间，截止频率和终端电容都标 (VR=12 V)。这一行没有再写封装。页脚页码写 17 / 46。光谱图号 KPINB0354EC，图题方括号写 S4707-01, S2506 series，方括号内侧各有两个 U+2005。图注写 (Typ. Ta=25 ˚C)，˚ 是 U+02DA。曲线标 S2506-02、S2506-04 和 S4707-01。QE=100%，百分号前面没有空格。手册图号是 KPINB0348EB。同一页还有 S6775、S6967、S8385、S8729 和 S4707-01，是别的前缀，没有放进这一页。` +
          placeS2506,
      ]),
      page("S2506-04", "2024-05", part("S2506-04"), [
        s2506Page +
          "一级标题写 S2506-04。主图 src 写成 k_s2506-04_pp_xx.jpg.thumb.252.252.jpg。alt 写 Si photodiode product photo。正文写 S2506-04 is a Si PIN photodiode with large active areas, molded into a visible-cut plastic SIP for detecting near infrared range only.。手册把 visible-cut 和 clear 写在同一句。name=\"description\" 和 og:description 都把 only. 和 Features 接在一起，中间没有空格：Features- Visible-cut- Plastic package: 7 × 7.8 mm- Photosensitive area size: 2.77 × 2.77 mm。可见特性第一条写 Visible-cut。相关产品轮播只列 S2506-02，图注写 Si PIN photodiode S2506-02，alt 写 s2506-02 product photo，文件名是 k_s2506-02_pp_xx.jpg。",
        "规格表感光面积 2.77 × 2.77 mm。封装 Plastic。封装类别 --。冷却 Non-cooled。反向电压最大 20 V。光谱范围 760 to 1100 nm。峰值 960 nm。光灵敏度典型 0.56 A/W。暗电流最大 10000 pA。截止频率典型 25 MHz。终端电容典型 15 pF。噪声等效功率典型 1.0×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s2506Measure +
          "测量条件仍写 Photosensitivity: λ=780 nm。光谱图 data-asset 仍是 k_s2506-02_sr_xx,0.jpg，文件名写的是 S2506-02。外形图 data-asset 仍是 KPINA0084EF.svg。" +
          s1226Docs,
        `${indexIntro}这一行是第 56 行，newState 是 false。productName 写 Si PIN photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s2506-04_pp_xx.jpg。typeNameSort 写成 S02506-0004。类型的值和显示都写成 --。感光面积的值写成 2.77 × 2.77，显示写成 2.77 × 2.77 mm。光谱范围的值写成 760 to 1100，显示才补上 nm。光灵敏度 0.56 A/W。暗电流 10000 pA。上升时间是 --。截止频率的值写成 25，显示写成 25 MHz。终端电容 15 pF。噪声等效功率的值写成 1.0×10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Plastic，封装类别 --。冷却 Non-cooled。手册标 659 KB。`,
        s2506SheetLead +
          "结构表这一只光谱范围 760 to 1100。660 nm 和 780 nm 是横线。830 nm 光灵敏度 0.25 A/W 写在这一行。短路电流 4.1 µA 写在这一行。产品页光灵敏度写成 0.56 A/W，对得上印在两行中间的 λp，测量条件仍写 λ=780 nm，这一列在手册里是横线。产品页峰值写成 960 nm，手册也印在两行中间。" +
          `${guide}第 17 页这一行写 0.25 (λ=830 nm) 和 0.56 (λ=λp)。封装写成 Plastic，下一行写 (visible-cut type)。截止频率、终端电容和感光面积与 S2506-02 印在中间，没有再写一遍。` +
          placeS2506,
      ]),
    ],
  },

  {
    id: "s2592",
    date: "2023-02",
    companyId: "hamamatsu",
    category: "product",
    title: "S2592：滨松热电制冷、紫外到近红外弱光探测 Si 光电二极管",
    summary:
      "产品页没有写发布日期。两只共用这一页。手册文件名是 s2592-03_etc_kspd1003e.pdf。pdf 信息里的 Title 是 Si photodiodes S2592 series。末页写 Information described in this material is current as of February 2023。最后一行写 Cat. No. KSPD1003E12，后面是两个空格，再写 Feb. 2023 DN，记为约 2023 年 2 月。索引 newState 都是 false，是第 57 行和第 58 行。",
    applications: [],
    technologies: [],
    models: [
      page("S2592-03", "2023-02", part("S2592-03"), [
        s2592Page +
          "一级标题写 S2592-03。主图 src 写成 k_s2592-03_-04_pp_xx.jpg.thumb.252.252.jpg。正文写 The S2592-03 combines a UV to near infrared Si photodiode with a thermoelectric cooler. A thermistor is also included in the same package to sense the Si photodiode chip temperature. This allows stable operation over long periods of time, making this sensor suitable for low-light-level detection where a high S/N is required. The S2592-03 is hermetically sealed in a TO-8 package.。手册写 The S2592 series sensors combine，并写 these sensors，还写 C1103-04 和 A3179 series。name=\"description\" 和 og:description 都把 package. 和 Features 接上，中间有一个空格，Features 和连字符之间没有空格，连字符后面是一个空格：Features- High S/N- High UV sensitivity- Built-in thermistor allows stable operation。相关产品轮播只列 S2592-04，链接是 /us/en/，没有 target。图注写 Si photodiode S2592-04，alt 写 Si photodiode product photo，文件名仍是 k_s2592-03_-04_pp_xx.jpg。",
        "规格表感光面积 2.4 × 2.4 mm，× 是 U+00D7，两边有空格。封装 Metal。封装类别 TO-8。冷却 TE-cooled。反向电压最大 5 V。光谱范围 190 to 1100 nm。峰值 960 nm。光灵敏度典型 0.5 A/W。暗电流最大 38 pA。上升时间典型 0.2 μs，μ 是 U+03BC。终端电容典型 65 pF。噪声等效功率典型 8.1×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，× 是 U+00D7。" +
          s2592Measure +
          "光谱图是 jpg，data-asset 写成 k_s2592-03_sr_xx,0.jpg，逗号在文件名里。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成小写 k-s2592-03-sr-xx%2C0.jpeg，下划线换成连字符，时间戳 1635494117433。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 k_s2592-03_do_xx,0.jpg。目录名是 03_03_Dimensional Outline，Dimensional 和 Outline 之间有一个空格。coreimg 文件名写成小写 k-s2592-03-do-xx%2C0.jpeg，时间戳 1635494276682。" +
          s1226Docs,
        `${indexIntro}这一行是第 57 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s2592-03_-04_pp_xx.jpg。typeNameSort 写成 S02592-0003。类型的值和显示都写成 --。感光面积的值写成 2.4 × 2.4，显示写成 2.4 × 2.4 mm。光谱范围的值写成 190 to 1100，显示才补上 nm。光灵敏度 0.5 A/W。暗电流 38 pA。上升时间的值写成 0.2，显示写成 0.2 μs，μ 是 U+03BC。截止频率是 --。终端电容 65 pF。噪声等效功率的值写成 8.1×10<sup>-15</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-8。冷却 TE-cooled。手册标 916 KB。索引地址 ${index}。另一只放在同一页。`,
        s2592SheetLead +
          "结构表这一只感光面积 2.4 × 2.4 mm。短路电流 5 µA。暗电流最大 10 pA。上升时间 0.2 µs。终端电容 65 pF。分流电阻 1 GΩ。噪声等效功率文本层写成 8.1 × 10-15。产品页光灵敏度写成 0.5 A/W，测量条件写 λ=960 nm。手册 λp 是 0.42 A/W，峰值也是 960 nm。产品页暗电流写成 38 pA，手册这一行是 10 pA。" +
          `${guide}第 28 页标题写 TE-cooled type Si photodiodes。说明写 These photosensors combine a UV to near infrared Si photodiode with a TE-cooler and deliver low dark current.。这一行感光面积 2.4 × 2.4，暗电流 10，噪声等效功率 8.1 × 10-15。制冷温度 35、光谱范围 190 to 1100、峰值 960 和封装 TO-8 印在两只中间。表头 Δ 是 U+0394。这一页没有光灵敏度栏。页脚页码写 28 / 46。光谱图号 KSPDB0182EC，并写 QE=100%，百分号前面没有空格。星号写 Refer to “Precautions against UV light exposure (P.45).”，引号是弯引号。暗电流对得上手册的 10 pA，对不上产品页和索引的 38 pA。` +
          placeS2592,
      ]),
      page("S2592-04", "2023-02", part("S2592-04"), [
        s2592Page +
          "一级标题写 S2592-04。主图 src 仍写成 k_s2592-03_-04_pp_xx.jpg.thumb.252.252.jpg。正文把型号写成 S2592-04，其余句子和 S2592-03 相同，仍写 hermetically sealed in a TO-8 package。name=\"description\" 和 og:description 同样把 package. 和 Features 接上，中间有一个空格。相关产品轮播只列 S2592-03，链接是 /us/en/，没有 target。图注写 Si photodiode S2592-03，alt 写 Si photodiode product photo。",
        "规格表感光面积 5.8 × 5.8 mm。封装 Metal。封装类别 TO-8。冷却 TE-cooled。反向电压最大 5 V。光谱范围 190 to 1100 nm。峰值 960 nm。光灵敏度典型 0.5 A/W。暗电流最大 200 pA。上升时间典型 1 μs。终端电容典型 380 pF。噪声等效功率典型 1.3×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s2592Measure +
          "光谱图 data-asset 仍是 k_s2592-03_sr_xx,0.jpg，文件名写的是 S2592-03。外形图 data-asset 仍是 k_s2592-03_do_xx,0.jpg。coreimg 路径改到 S2592-04，文件名仍是 k-s2592-03-sr-xx%2C0.jpeg 和 k-s2592-03-do-xx%2C0.jpeg。" +
          s1226Docs,
        `${indexIntro}这一行是第 58 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s2592-03_-04_pp_xx.jpg。typeNameSort 写成 S02592-0004。类型的值和显示都写成 --。感光面积的值写成 5.8 × 5.8，显示写成 5.8 × 5.8 mm。光谱范围的值写成 190 to 1100，显示才补上 nm。光灵敏度 0.5 A/W。暗电流 200 pA。上升时间的值写成 1，显示写成 1 μs。截止频率是 --。终端电容 380 pF。噪声等效功率的值写成 1.3×10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-8。冷却 TE-cooled。手册标 916 KB。`,
        s2592SheetLead +
          "结构表这一只感光面积 5.8 × 5.8 mm。短路电流 28 µA。暗电流最大 25 pA。上升时间 1 µs。终端电容 380 pF。分流电阻 0.4 GΩ。噪声等效功率文本层写成 1.3 × 10-14。产品页光灵敏度仍写成 0.5 A/W。手册 λp 的 0.42 A/W 印在两行中间。产品页暗电流写成 200 pA，手册这一行是 25 pA。" +
          `${guide}第 28 页这一行感光面积 5.8 × 5.8，暗电流 25，噪声等效功率 1.3 × 10-14。制冷温度、光谱范围、峰值和封装与 S2592-03 印在中间，没有再写一遍。暗电流对得上手册的 25 pA，对不上产品页和索引的 200 pA。` +
          placeS2592,
      ]),
    ],
  },

  {
    id: "s2744",
    date: "2011-10",
    companyId: "hamamatsu",
    category: "product",
    title: "S2744：滨松大感光面 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。两只共用这一页。手册文件名是 s2744-08_etc_kpin1049e.pdf。pdf 信息里的 Title 是 Si PIN photodiode S2744/S3588-08/-09。末页写 Information described in this material is current as of October, 2011。最后一行写 Cat. No. KPIN1049E06 Oct. 2011 DN，记为约 2011 年 10 月。索引 newState 都是 false，是第 59 行和第 60 行。",
    applications: [],
    technologies: [],
    models: [
      page("S2744-08", "2011-10", part("S2744-08"), [
        s2744Page +
          "一级标题写 S2744-08。主图 src 写成 k_s2744-08_pp_xx.jpg.thumb.252.252.jpg。name=\"description\" 和 og:description 都写 Features- Sensitivity matching with BGO and CsI(TI) scintillators- Low capacitance- High-speed response- High stability- Good energy resolution。Features 和连字符之间没有空格，连字符后面是一个空格。相关产品轮播按 S2744-09、S3204-08、S3204-09、S3584-08、S3584-09、S3588-08、S3588-09 排。链接是 /us/en/product/optical-sensors/photodiodes/si-photodiodes/ 再加型号，没有 target。图注写 Si PIN photodiode 再加型号。S3204-08 的 alt 写 S3204-08 product photo，其余 alt 写 Si photodiode product photo。S3204、S3584 和 S3588 是别的前缀，没有放进这一页。",
        "规格表感光面积 20 × 10 mm，× 是 U+00D7，两边有空格。封装 Ceramic。封装类别这一格是空的。冷却 Non-cooled。反向电压最大 100 V。光谱范围 340 to 1100 nm。峰值 960 nm。光灵敏度典型 0.66 A/W。暗电流最大 10000 pA。截止频率典型 25 MHz。终端电容典型 85 pF。噪声等效功率典型 4.7×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，× 是 U+00D7。" +
          s2744Measure +
          "光谱图是 jpg，data-asset 写成 k_s2744-08_sr_xx,0.jpg，逗号在文件名里。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成小写 k-s2744-08-sr-xx%2C0.jpeg，下划线换成连字符，时间戳 1635494117912。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KPINA0039EC.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kpina0039ec.svg，时间戳 1635494649072。" +
          s2744Docs,
        `${indexIntro}这一行是第 59 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Large active area Si PIN photodiode，photodiode 是单数，产品页二级标题是复数 photodiodes。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s2744-08_pp_xx.jpg。typeNameSort 写成 S02744-0008。类型的值写成 For X-ray，显示写成 For X-ray detection。感光面积的值写成 20 × 10，显示写成 20 × 10 mm。光谱范围的值写成 340 to 1100，显示才补上 nm。光灵敏度 0.66 A/W。暗电流 10000 pA。上升时间的值和显示都写成 --。截止频率的值写成 25，显示写成 25 MHz。终端电容 85 pF。噪声等效功率的值写成 4.7×10<sup>-14</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 581 KB。索引地址 ${index}。另一只放在同一页。`,
        s2744SheetLead +
          "产品页感光面积写成 20 × 10 mm。手册、外形图和选型指南都写成 10 × 20。产品页暗电流只写最大 10000 pA，对得上印在四只中间的最大 10 nA，没有写典型 3 nA。产品页光灵敏度 0.66 A/W 对得上 λp，测量条件写 λ=λp。" +
          `${guide}第 32 页标题写 Large-area Si PIN photodiodes。说明写 These are photosensors for high energy physics, mainly used with a scintillator being coupled. A long and narrow shape type is also available.。S2744-08 窗材料写 Epoxy resin。S2744-09 窗材料写 None。感光面积 10 × 20、暗电流 10 和终端电容 85 印在这两只中间。耗尽层厚度 0.3、光谱范围 340 to 1100、λ=960 nm 光灵敏度 0.66 和封装 Ceramic 的文本层落在 S3204-09 和 S3584-08 之间，位置在 S2744-08 到 S3588-09 这一组的中部。这一页没有截止频率栏，也没有噪声等效功率栏。页脚页码写 32 / 46。光谱图号 KPINB0265EE，图题方括号写 S2744/S3588 series，方括号内侧各有两个 U+2005。图注一处写 (Typ. Ta=25 ˚C)，˚ 是 U+02DA，另一处写 (Typ. Ta=25 °C)，° 是 U+00B0，并写 QE=100%，百分号前面没有空格。手册图号是 KPINB0265EC。同一页还有 S3204、S3584 和 S3588，是别的前缀，没有放进这一页。` +
          placeS2744,
      ]),
      page("S2744-09", "2011-10", part("S2744-09"), [
        s2744Page +
          "一级标题写 S2744-09。主图 src 写成 k_s2744-09_pp_xx.jpg.thumb.252.252.jpg。name=\"description\" 和 og:description 与 S2744-08 相同。锚点比 S2744-08 多一项 Notice。Notice 正文写 The chip of this product is not sealed and is exposed. 下一行写 Parts such as electrodes on the chip are not protected by an enclosure or window and so require especially strict care during handling compared to ordinary products. 再下一行写 Before using this product, always read “Precautions / Unsealed products” described below.。引号是弯引号，“ 是 U+201C，” 是 U+201D。这段 p 后面多一个 </p>。相关产品轮播按 S2744-08、S3204-08、S3204-09、S3584-08、S3584-09、S3588-08、S3588-09 排。链接同样是产品路径，没有 target。S3204-08 的 alt 仍写 S3204-08 product photo。",
        "规格表感光面积 20 × 10 mm。封装 Ceramic。封装类别 Unsealed。冷却 Non-cooled。反向电压最大 100 V。光谱范围 340 to 1100 nm。峰值 960 nm。光灵敏度典型 0.66 A/W。暗电流最大 10000 pA。截止频率典型 25 MHz。终端电容典型 85 pF。噪声等效功率典型 4.7×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s2744Measure +
          "光谱图 data-asset 仍是 k_s2744-08_sr_xx,0.jpg，文件名写的是 S2744-08。coreimg 路径改到 S2744-09，文件名仍是 k-s2744-08-sr-xx%2C0.jpeg，时间戳仍是 1635494117912。外形图 data-asset 写成 kpina0108ea.svg，字母是小写。coreimg 文件名写成 kpina0108ea.svg，时间戳 1635494694937。" +
          "相关文档在免责声明前面先列未密封产品注意事项 Precautions / Unsealed products，标 373 KB/PDF。同一条链接在金属、陶瓷和塑料产品注意事项后面又出现一次，仍标 373 KB/PDF。" +
          s2744Docs,
        `${indexIntro}这一行是第 60 行，newState 是 false。productName 写 Si PIN photodiode。productExp 与 S2744-08 相同，photodiode 是单数。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s2744-09_pp_xx.jpg。typeNameSort 写成 S02744-0009。类型的值写成 For X-ray，显示写成 For X-ray detection。感光面积的值写成 20 × 10，显示写成 20 × 10 mm。光谱范围的值写成 340 to 1100，显示才补上 nm。光灵敏度 0.66 A/W。暗电流 10000 pA。上升时间是 --。截止频率的值写成 25，显示写成 25 MHz。终端电容 85 pF。噪声等效功率的值写成 4.7×10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 Unsealed。冷却 Non-cooled。手册标 581 KB。`,
        s2744SheetLead +
          "产品页封装类别写成 Unsealed，对得上手册窗材料。选型指南这一行窗材料写成 None。产品页感光面积仍写成 20 × 10 mm。手册 λp 的 0.66 A/W 印在四只中间。产品页暗电流仍写成 10000 pA。" +
          `${guide}第 32 页这一行窗材料写 None。感光面积、暗电流和终端电容与 S2744-08 印在中间，没有再写一遍。耗尽层、光谱范围、光灵敏度和封装仍落在这一组的中部。` +
          placeS2744,
      ]),
    ],
  },

  {
    id: "s2833",
    date: "2023-01",
    companyId: "hamamatsu",
    category: "product",
    title: "S2833：滨松透明塑料封装 Si 光电二极管",
    summary:
      "产品页没有写发布日期。两只共用这一页。手册文件名是 s5627-01_etc_kspd1025e.pdf。pdf 信息里的 Title 是 Si photodiodes S5627-01, S4797-01, S2388-01, etc.。末页写 Information described in this material is current as of January 2023。最后一行写 Cat. No. KSPD1025E10 Jan. 2023 DN，记为约 2023 年 1 月。索引 newState 都是 false，是第 61 行和第 62 行。",
    applications: [],
    technologies: [],
    models: [
      page("S2833-01", "2023-01", part("S2833-01"), [
        s2833Page +
          "一级标题写 S2833-01。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Si Photodiode molded into clear plastic package，Photodiode 的 P 是大写。主图 src 写成 k_s2833-01_pp_xx.jpg.thumb.252.252.jpg。alt 写 S2833-01 product photo。相关产品轮播这一块是空的，没有列型号。",
        "规格表感光面积 2.4 × 2.8 mm，× 是 U+00D7，两边有空格。封装 Plastic。封装类别 --。冷却 Non-cooled。反向电压最大 10 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.58 A/W。暗电流最大 10 pA。上升时间典型 2.5 μs，μ 是 U+03BC。终端电容典型 700 pF。" +
          s2833Measure01 +
          "光谱图是 svg，data-asset 写成 KSPDB0129EE.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kspdb0129ee.svg，时间戳 1635494709849。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KSPDA0123EC.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kspda0123ec.svg，时间戳 1739420373534。" +
          s2833Docs01,
        `${indexIntro}这一行是第 61 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同，Photodiode 的 P 是大写。thumbAlt 写 S2833-01 product photo。缩略图文件名是 k_s2833-01_pp_xx.jpg。typeNameSort 写成 S02833-0001。类型的值和显示都写成 --。感光面积的值写成 2.4 × 2.8，显示写成 2.4 × 2.8 mm。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.58 A/W。暗电流 10 pA。上升时间的值写成 2.5，显示写成 2.5 μs，μ 是 U+03BC。截止频率是 --。终端电容 700 pF。噪声等效功率是 --。封装 Plastic，封装类别 --。冷却 Non-cooled。手册标 678 KB。索引地址 ${index}。另一只放在同一页。`,
        s2833SheetLead +
          "产品页上升时间写成 2.5 μs，终端电容写成 700 pF，对得上印在两只中间的数。产品页峰值 960 nm、光灵敏度 0.58 A/W、暗电流 10 pA 印在 S2833-01 这一行。手册没有把 S2833-04 写进特性。" +
          `${guide}第 14 页小标题写 For visible to near IR range。说明写 These photodiodes have sensitivity in the visible to near infrared range.。S2833-01 这一行没有数字。感光面积 2.4 × 2.8 印在上一行 S1787-08 和这一行中间，那是 S1787-08 的面积。S1787 已经单独成页，没有放进这一页。页脚页码写 14 / 46。光谱图号 KSPDB0286EF，图题写 S4011-06DS, S1787-08, S2833-01/-04, S16765-01MS, S16838-02MS, S16840-02MS。图注写 (Typ. Ta=25 ˚C)，˚ 是 U+02DA。同一页表头另一处写 (Typ. Ta=25 °C)，° 是 U+00B0，并写 QE=100%，百分号前面没有空格。手册图号是 KSPDB0129EE。` +
          placeS2833,
      ]),
      page("S2833-04", "2023-01", part("S2833-04"), [
        s2833Page +
          "一级标题写 S2833-04。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Si photodiode molded into clear plastic package，photodiode 的 p 是小写。主图 src 写成 k_s2833-04_pp_xx.jpg.thumb.252.252.jpg。alt 写 Si photodiode product photo。相关产品轮播只列 S2833-01。链接是 /us/en/product/optical-sensors/photodiodes/si-photodiodes/S2833-01.html，没有 target。图注写 Si photodiode S2833-01。alt 写 S2833-01 product photo。文件名是 k_s2833-01_pp_xx.jpg，没有 .thumb。",
        "规格表感光面积 2.4 × 2.8 mm。封装 Plastic。封装类别 --。冷却 Non-cooled。反向电压最大 10 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.58 A/W。暗电流最大 10 pA。上升时间典型 0.5 μs，μ 是 U+03BC。终端电容典型 200 pF。" +
          s2833Measure04 +
          "光谱图是 jpg，data-asset 写成 k_s2833-01_sr_xx,0.jpg，文件名写的是 S2833-01，逗号在文件名里。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成小写 k-s2833-01-sr-xx%2C0.jpeg，下划线换成连字符，时间戳 1635494118188。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KSPDA0184EB.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0184eb.svg，时间戳 1739420396268。" +
          s2833Docs04,
        `${indexIntro}这一行是第 62 行，newState 是 false。productName 写 Si photodiode。productExp 写 Si photodiode molded into clear plastic package, for visible to NIR range，末尾有一个空格。产品页二级标题没有 for visible to NIR range，photodiode 的 p 是小写。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s2833-04_pp_xx.jpg。typeNameSort 写成 S02833-0004。类型的值和显示都写成 --。感光面积的值写成 2.4 × 2.8，显示写成 2.4 × 2.8 mm。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.58 A/W。暗电流 10 pA。上升时间的值写成 0.5，显示写成 0.5 μs，μ 是 U+03BC。截止频率是 --。终端电容 200 pF。噪声等效功率是 --。封装 Plastic，封装类别 --。冷却 Non-cooled。手册标 678 KB。`,
        s2833SheetLead +
          "产品页上升时间写成 0.5 μs，终端电容写成 200 pF。手册这两项印在两只中间，是 2.5 µs 和 700 pF。0.5 µs 和 200 pF 印在 S4011-06DS 这一行。产品页峰值、光灵敏度和暗电流仍与印在 S2833-01 这一行的 960 nm、0.58 A/W、10 pA 相同。" +
          `${guide}第 14 页这一行写光谱范围 320 to 1100，峰值 960，λ=λp 写 0.58，暗电流 10，感光面积 2.4 × 2.8，封装 Plastic。S2833-01 那一行没有这些数字。这一页没有上升时间栏，也没有终端电容栏。光谱图号仍是 KSPDB0286EF。` +
          placeS2833,
      ]),
    ],
  },

  {
    id: "s3071",
    date: "2025-04",
    companyId: "hamamatsu",
    category: "product",
    title: "S3071：滨松大面积高速 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。两只共用这一页。手册文件名是 s3071_etc_kpin1044e.pdf。pdf 信息里的 Title 是空的。末页写 Information described in this material is current as of April, 2025。最后一行写 Cat. No. KPIN1044E08 Apr. 2025 DN，记为约 2025 年 4 月。索引 newState 都是 false，是第 63 行和第 64 行。",
    applications: [],
    technologies: [],
    models: [
      page("S3071", "2025-04", part("S3071"), [
        s3071Page +
          "一级标题写 S3071。主图 src 写成 k_s3071_pp_xx.jpg.thumb.252.252.jpg。alt 写 S3071 product photo。正文写 The S3071 is a Si PIN photodiode having a relatively large photosensitive area yet it offers excellent frequency response at 40 MHz. This photodiode is suitable for FSO(free space optics) and high-speed pulsed light detection.。FSO 和左括号之间没有空格。name=\"description\" 和 og:description 都把 40 和 MHz 之间写成两个空格，并把 detection. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格：Features-Photosensitive area size: φ5.0 mm-Cutoff frequency: 40 MHz (VR=24 V)-High reliability: TO-8 metal package。可见特性三条是 Photosensitive area size: φ5.0 mm、Cutoff frequency: 40 MHz (V<sub>R</sub>=24 V)、High reliability: TO-8 metal package。φ 是 U+03C6。截止频率这一条的 R 写成下标。相关产品轮播先列 C8366，再列 S3072。链接是 /us/en/，没有 target。C8366 的 alt 写 C8366, -01 product photo，图注写 Photosensor amplifier C8366，文件名是 k_c8366_pp_xx.jpg。S3072 的 alt 写 Si photodiode product photo，图注写 Si PIN photodiode S3072，文件名是 k_s3072_s3399_pp_xx.jpg。C8366 不在这一索引上，没有另开一页。",
        "规格表感光面积 φ5.0 mm，φ 是 U+03C6。封装 Metal。封装类别 TO-8。冷却 Non-cooled。反向电压最大 50 V。光谱范围 320 to 1060 nm。峰值 920 nm。光灵敏度典型 0.54 A/W。暗电流最大 10000 pA。截止频率典型 40 MHz。终端电容典型 18 pF。噪声等效功率典型 2.1×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，× 是 U+00D7。" +
          s3071Measure +
          "光谱图是 jpg，data-asset 写成 k_s3071_sr_xx,0.jpg，逗号在文件名里。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成小写 k-s3071-sr-xx%2C0.jpeg，下划线换成连字符，时间戳 1635494118440。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KPINA0027ED.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kpina0027ed.svg，时间戳 1635494523854。" +
          s1226Docs,
        `${indexIntro}这一行是第 63 行，newState 是 false。productName 写 Si PIN photodiode。productExp 与二级标题相同。thumbAlt 写 S3071 product photo。缩略图文件名是 k_s3071_pp_xx.jpg。typeNameSort 写成 S03071。类型的值和显示都写成 --。感光面积的值写成 φ5.0，显示写成 φ5.0 mm。光谱范围的值写成 320 to 1060，显示才补上 nm。光灵敏度 0.54 A/W。暗电流 10000 pA。上升时间的值和显示都写成 --。截止频率的值写成 40，显示写成 40 MHz。终端电容 18 pF。噪声等效功率的值写成 2.1×10<sup>-14</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-8。冷却 Non-cooled。手册标 597 KB。索引地址 ${index}。另一只放在同一页。`,
        s3071SheetLead +
          "产品页光灵敏度写成 0.54 A/W，测量条件写 λ=780 nm，对得上印在两只中间的 780 nm 这一列。手册 λp 是 0.6 A/W。产品页峰值写成 920 nm，对得上印在两只中间的峰值。产品页暗电流只写最大 10000 pA，对得上这一行最大 10 nA，没有写典型 0.5 nA。产品页截止频率 40 MHz、终端电容 18 pF 对得上这一行。" +
          `${guide}第 19 页标题写 High-speed response Si PIN photodiodes。小标题写 10 MHz to less than 100 MHz。说明写 Metal package types are available.。S3071 这一行截止频率 40，条件 (VR=24 V)，感光面积 ϕ5，终端电容 18，条件也是 (VR=24 V)。λ=660 nm 的 0.47 和 λ=780 nm 的 0.54 印在 S3072 和 S3071 中间。封装 TO-8 印在 S3071 和下一行 S12271 中间。这一页没有暗电流栏，也没有峰值栏。页脚页码写 19 / 46。图题方括号写 S5821 series, S3071, S3072，方括号内侧各有两个 U+2005。曲线标 S3071, S3072。图号 KPINB0335EB。图注一处写 (Typ. Ta=25 ˚C)，˚ 是 U+02DA，另一处写 (Typ. Ta=25 °C)，° 是 U+00B0，并写 QE=100%，百分号前面没有空格。手册图号是 KPINB0147EB。同一页还有 S5821、S9119、S1223 和 S12271，是别的前缀，没有放进这一页。S1223 已经单独成页。` +
          placeS3071,
      ]),
      page("S3072", "2025-04", part("S3072"), [
        s3071Page +
          "一级标题写 S3072。主图 src 写成 k_s3072_s3399_pp_xx.jpg.thumb.252.252.jpg。alt 写 Si photodiode product photo。正文把型号写成 S3072，频率写成 45 MHz，其余句子和 S3071 相同，FSO 和左括号之间仍没有空格。name=\"description\" 和 og:description 都在 area 和 yet 之间写成两个空格，40 MHz 那种两个空格没有出现在这一页。Features 和连字符的接法和 S3071 相同：Features-Photosensitive area size: φ3.0 mm-Cutoff frequency: 45 MHz (VR=24 V)-High reliability: TO-5 metal package。可见特性的截止频率写成 45 MHz (VR=24 V)，R 没有下标。封装写成 TO-5 metal package。相关产品轮播只列 S3071。链接是 /us/en/product/optical-sensors/photodiodes/si-photodiodes/S3071.html，没有 target。图注写 Si PIN photodiode S3071。alt 写 S3071 product photo。文件名是 k_s3071_pp_xx.jpg，没有 .thumb。",
        "规格表感光面积 φ3.0 mm。封装 Metal。封装类别 TO-5。冷却 Non-cooled。反向电压最大 50 V。光谱范围 320 to 1060 nm。峰值 920 nm。光灵敏度典型 0.54 A/W。暗电流最大 10000 pA。截止频率典型 45 MHz。终端电容典型 7 pF。噪声等效功率典型 1.6×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s3071Measure +
          "光谱图 data-asset 仍是 k_s3071_sr_xx,0.jpg，文件名写的是 S3071。coreimg 路径改到 S3072，文件名仍是 k-s3071-sr-xx%2C0.jpeg，时间戳仍是 1635494118440。外形图 data-asset 写成 KPINA0024.svg，没有 ED。coreimg 文件名写成 kpina0024.svg，时间戳 1743569407298。" +
          s1226Docs,
        `${indexIntro}这一行是第 64 行，newState 是 false。productName 写 Si PIN photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s3072_s3399_pp_xx.jpg。typeNameSort 写成 S03072。类型的值和显示都写成 --。感光面积的值写成 φ3.0，显示写成 φ3.0 mm。光谱范围的值写成 320 to 1060，显示才补上 nm。光灵敏度 0.54 A/W。暗电流 10000 pA。上升时间是 --。截止频率的值写成 45，显示写成 45 MHz。终端电容 7 pF。噪声等效功率的值写成 1.6×10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-5。冷却 Non-cooled。手册标 597 KB。`,
        s3071SheetLead +
          "产品页封装类别写成 TO-5。手册 TO-5 印在 S3399 这一行，S3072 这一行没有封装词。产品页光灵敏度仍写成 0.54 A/W，对得上印在两只中间的 780 nm。手册这一行暗电流典型是 0.3 nA，最大仍是 10 nA。产品页只写最大 10000 pA。产品页截止频率 45 MHz、终端电容 7 pF 对得上这一行。" +
          `${guide}第 19 页这一行截止频率 45，条件 (VR=24 V)，感光面积 ϕ3，终端电容 7，条件也是 (VR=24 V)。0.47 和 0.54 与 S3071 印在中间，没有再写一遍。这一行没有封装词。TO-8 仍落在 S3071 和 S12271 中间。` +
          placeS3071,
      ]),
    ],
  },

  {
    id: "s3204",
    date: "2012-01",
    companyId: "hamamatsu",
    category: "product",
    title: "S3204：滨松大感光面积 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。两只共用这一页。手册文件名是 s3204-08_etc_kpin1051e.pdf。pdf 信息里的 Title 是 s3204_etc_kpin1051e10.indd。末页写 Information described in this material is current as of January, 2012。最后一行写 Cat. No. KPIN1051E10 Jan. 2012 DN，记为约 2012 年 1 月。索引 newState 都是 false，是第 65 行和第 66 行。",
    applications: [],
    technologies: [],
    models: [
      page("S3204-08", "2012-01", part("S3204-08"), [
        s3204Page +
          "一级标题写 S3204-08。主图 src 写成 k_s3204-08_pp_xx.jpg.thumb.252.252.jpg。alt 写 S3204-08 product photo。相关产品轮播按 S2744-08、S2744-09、S3204-09、S3584-08、S3584-09、S3588-08、S3588-09 排。链接是 /us/en/product/optical-sensors/photodiodes/si-photodiodes/ 再加型号，没有 target。图注写 Si PIN photodiode 再加型号。alt 都写 Si photodiode product photo。S2744 已经单独成页。S3584 和 S3588 是别的前缀，没有放进这一页。",
        "规格表感光面积 18 × 18 mm，× 是 U+00D7，两边有空格。封装 Ceramic。封装类别 --。冷却 Non-cooled。反向电压最大 100 V。光谱范围 340 to 1100 nm。峰值 960 nm。光灵敏度典型 0.66 A/W。暗电流最大 20000 pA。截止频率典型 20 MHz。终端电容典型 130 pF。噪声等效功率典型 6.6×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，× 是 U+00D7。" +
          s3204Measure +
          "光谱图是 jpg，data-asset 写成 k_s3204-08_sr_xx,0.jpg，逗号在文件名里。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成小写 k-s3204-08-sr-xx%2C0.jpeg，下划线换成连字符，时间戳 1635494119090。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KPINA0040EC.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kpina0040ec.svg，时间戳 1635494577664。" +
          s2744Docs,
        `${indexIntro}这一行是第 65 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Large photosensitive area Si PIN photodiode，photodiode 是单数，产品页二级标题是复数 photodiodes。thumbAlt 写 S3204-08 product photo。缩略图文件名是 k_s3204-08_pp_xx.jpg。typeNameSort 写成 S03204-0008。类型的值写成 For X-ray，显示写成 For X-ray detection。感光面积的值写成 18 × 18，显示写成 18 × 18 mm。光谱范围的值写成 340 to 1100，显示才补上 nm。光灵敏度 0.66 A/W。暗电流 20000 pA。上升时间的值和显示都写成 --。截止频率的值写成 20，显示写成 20 MHz。终端电容 130 pF。噪声等效功率的值写成 6.6×10<sup>-14</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 569 KB。索引地址 ${index}。另一只放在同一页。`,
        s3204SheetLead +
          "产品页感光面积写成 18 × 18 mm，对得上手册和选型指南。产品页暗电流只写最大 20000 pA，对得上印在两只中间的最大 20 nA，没有写典型 6 nA。产品页光灵敏度 0.66 A/W 对得上 λp，测量条件写 λ=λp。产品页封装类别写成 --。手册窗材料写 Epoxy resin。" +
          `${guide}第 32 页标题写 Large-area Si PIN photodiodes。说明写 These are photosensors for high energy physics, mainly used with a scintillator being coupled. A long and narrow shape type is also available.。S3204-08 窗材料写 Epoxy resin。S3204-09 窗材料写 None。感光面积 18 × 18、暗电流 20 和终端电容 130 印在这两只中间。文本层在 S3204-08 这一行和感光面积这一行的最左边各有一个 2。耗尽层厚度 0.3、光谱范围 340 to 1100、λ=960 nm 光灵敏度 0.66 和封装 Ceramic 印在 S3204-09 和 S3584-08 中间，位置在 S2744-08 到 S3588-09 这一组的中部。这一页没有截止频率栏，也没有噪声等效功率栏。页脚页码写 32 / 46。表头条件写成 (Typ.Ta=25 °C)，Typ 和 Ta 之间没有空格，° 是 U+00B0。光谱图号 KPINB0277EC，图题方括号写 S3204/S3584 series，方括号内侧各有两个 U+2005。曲线标 S3204/S3584-08 和 S3204/S3584-09。图注写 (Typ. Ta=25 ˚C)，˚ 是 U+02DA，并写 QE=100%，百分号前面没有空格。手册图号是 KPINB0227ED 和 KPINB0264ED。同一页还有 S2744 和 S3588。S2744 已经单独成页。` +
          placeS3204,
      ]),
      page("S3204-09", "2012-01", part("S3204-09"), [
        s3204Page +
          "一级标题写 S3204-09。主图 src 写成 k_s3204-09_pp_xx.jpg.thumb.252.252.jpg。alt 写 Si photodiode product photo。name=\"description\" 和 og:description 与 S3204-08 相同。锚点比 S3204-08 多一项 Notice。Notice 正文写 The chip of this product is not sealed and is exposed. 下一行写 Parts such as electrodes on the chip are not protected by an enclosure or window and so require especially strict care during handling compared to ordinary products. 再下一行写 Before using this product, always read “Precautions / Unsealed products” described below.。引号是弯引号，“ 是 U+201C，” 是 U+201D。这段 p 后面多一个 </p>。Notice 下面先列未密封产品注意事项 Precautions / Unsealed products，标 373 KB/PDF。相关产品轮播按 S2744-08、S2744-09、S3204-08、S3584-08、S3204-09、S3588-08、S3588-09 排，轮播里有当前型号，没有 S3584-09。链接同样是产品路径，没有 target。S3204-08 的 alt 写 S3204-08 product photo，其余 alt 写 Si photodiode product photo。",
        "规格表感光面积 18 × 18 mm。封装 Ceramic。封装类别 Unsealed。冷却 Non-cooled。反向电压最大 100 V。光谱范围 340 to 1100 nm。峰值 960 nm。光灵敏度典型 0.66 A/W。暗电流最大 20000 pA。截止频率典型 20 MHz。终端电容典型 130 pF。噪声等效功率典型 6.6×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s3204Measure +
          "光谱图是 svg，data-asset 写成 kpinb0264ed.svg，字母是小写。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成 kpinb0264ed.svg，时间戳 1635494748185。外形图 data-asset 写成 kpina0110ea.svg，字母是小写。coreimg 文件名写成 kpina0110ea.svg，时间戳 1635494695591。" +
          "相关文档在金属、陶瓷和塑料产品注意事项后面再列一次未密封产品注意事项 Precautions / Unsealed products，仍标 373 KB/PDF。" +
          s2744Docs,
        `${indexIntro}这一行是第 66 行，newState 是 false。productName 写 Si PIN photodiode。productExp 与 S3204-08 相同，photodiode 是单数。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s3204-09_pp_xx.jpg。typeNameSort 写成 S03204-0009。类型的值写成 For X-ray，显示写成 For X-ray detection。感光面积的值写成 18 × 18，显示写成 18 × 18 mm。光谱范围的值写成 340 to 1100，显示才补上 nm。光灵敏度 0.66 A/W。暗电流 20000 pA。上升时间是 --。截止频率的值写成 20，显示写成 20 MHz。终端电容 130 pF。噪声等效功率的值写成 6.6×10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 Unsealed。冷却 Non-cooled。手册标 569 KB。下一行是第 67 行，S3399，共用 s3071_etc_kpin1044e.pdf，是别的前缀。`,
        s3204SheetLead +
          "产品页封装类别写成 Unsealed，对得上手册窗材料。选型指南这一行窗材料写成 None。产品页感光面积仍写成 18 × 18 mm。手册暗电流最大 20 nA 印在两只中间。产品页只写最大 20000 pA。产品页光谱图文件名对得上没有窗的那张，图号 KPINB0264ED。" +
          `${guide}第 32 页这一行窗材料写 None。感光面积、暗电流和终端电容与 S3204-08 印在中间，没有再写一遍。耗尽层、光谱范围、光灵敏度和封装仍落在 S3204-09 和 S3584-08 中间。` +
          placeS3204,
      ]),
    ],
  },

  {
    id: "s3399",
    date: "2025-04",
    companyId: "hamamatsu",
    category: "product",
    title: "S3399：滨松大面积高速 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s3071_etc_kpin1044e.pdf。pdf 信息里的 Title 是空的。末页写 Information described in this material is current as of April, 2025。最后一行写 Cat. No. KPIN1044E08 Apr. 2025 DN，记为约 2025 年 4 月。索引 newState 是 false，是第 67 行。",
    applications: [],
    technologies: [],
    models: [
      page("S3399", "2025-04", part("S3399"), [
        s3399Page +
          "一级标题写 S3399。主图 src 写成 k_s3072_s3399_pp_xx.jpg.thumb.252.252.jpg。alt 写 Si photodiode product photo。正文写 The S3399 is a Si PIN photodiode having a relatively large photosensitive area yet it offers excellent frequency response at 100 MHz. This photodiode is suitable for FSO(free space optics) and high-speed pulsed light detection.。is 和 a 之间是一个空格。FSO 和左括号之间没有空格。name=\"description\" 和 og:description 都在 is 和 a 之间写成两个空格，并把 detection. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格：Features-Photosensitive area size: φ3.0 mm-Cutoff frequency: 100 MHz (VR=10 V)-High reliability: TO-5 metal package。可见特性三条是 Photosensitive area size: φ3.0 mm、Cutoff frequency: 100 MHz (V<sub>R</sub>=10 V)、High reliability: TO-5 metal package。φ 是 U+03C6。截止频率这一条的 R 写成下标。相关产品轮播只列 C8366。链接是 /us/en/product/optical-sensors/photodiodes/photosensor-amplifier/C8366.html，没有 target。alt 写 C8366, -01 product photo，图注写 Photosensor amplifier C8366，文件名是 k_c8366_pp_xx.jpg。C8366 不在这一索引上，没有另开一页。",
        "规格表感光面积 φ3.0 mm，φ 是 U+03C6。封装 Metal。封装类别 TO-5。冷却 Non-cooled。反向电压最大 30 V。光谱范围 320 to 1000 nm。峰值 840 nm。光灵敏度典型 0.58 A/W。暗电流最大 1000 pA。截止频率典型 100 MHz。终端电容典型 20 pF。噪声等效功率典型 9.4×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，× 是 U+00D7。" +
          s3399Measure +
          "光谱图是 jpg，data-asset 写成 k_s3071_sr_xx,0.jpg，文件名写的是 S3071，逗号在文件名里。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成小写 k-s3071-sr-xx%2C0.jpeg，下划线换成连字符，时间戳 1635494118440。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KPINA0026.svg，没有 ED。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kpina0026.svg，时间戳 1743569407010。" +
          s1226Docs,
        `${indexIntro}这一行是第 67 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Large photosensitive area, high-speed Si PIN photodiode。产品页二级标题没有 photosensitive，也没有这个逗号。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s3072_s3399_pp_xx.jpg。typeNameSort 写成 S03399。类型的值和显示都写成 --。感光面积的值写成 φ3.0，显示写成 φ3.0 mm。光谱范围的值写成 320 to 1000，显示才补上 nm。光灵敏度 0.58 A/W。暗电流 1000 pA。上升时间的值和显示都写成 --。截止频率的值写成 100，显示写成 100 MHz。终端电容 20 pF。噪声等效功率的值写成 9.4×10<sup>-15</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-5。冷却 Non-cooled。手册标 597 KB。索引地址 ${index}。下一行是第 68 行，S3584-08。S3584-09 是第 69 行，共用 s3204-08_etc_kpin1051e.pdf，是别的前缀。`,
        s3399SheetLead +
          "产品页光灵敏度写成 0.58 A/W，测量条件写 λ=780 nm，对得上印在 S3399 和 S3883 中间的 780 nm 这一列。手册 λp 是 0.6 A/W。产品页峰值写成 840 nm，光谱范围写成 320 to 1000 nm，对得上印在这两只中间的数。产品页暗电流只写最大 1000 pA，对得上这一行最大 1.0 nA，没有写典型 0.1 nA。产品页截止频率 100 MHz、终端电容 20 pF 对得上这一行，条件是 *4，VR=10 V。产品页反向电压最大 30 V，对得上印在 S3399 和 S3883 中间的 30 V。产品页封装类别写成 TO-5，对得上手册这一行。" +
          `${guide}第 16 页标题写 High-speed response Si PIN photodiodes。小标题写 100 MHz to less than 1 GHz。说明写 These Si PIN photodiodes have a large photosensitive area (ϕ0.79 to ϕ3 mm) yet deliver excellent frequency response characteristics.。S3399 这一行感光面积 ϕ3，没有 .0。终端电容 20，条件 (VR=10 V)，R 落在下一行。截止频率的数字 100 印在 S5971 和 S3399 中间，更靠近 S5971。它的条件 (VR=10 V) 也印在这两行中间，更靠近 S3399。λ=660 nm 的 0.45、λ=780 nm 的 0.58 和封装 TO-5 印在 S3399 和 S3883 中间。这一页没有暗电流栏，也没有峰值栏。页脚页码写 16 / 46。表头条件写成 (Typ. Ta=25 °C)，° 是 U+00B0。图题方括号写 S5971, S5972, S3399, S3883, S13337-01，方括号内侧各有两个 U+2005。曲线标 S3399, S3883。图号 KPINB0316EE。图注写 QE=100%，百分号前面没有空格。手册图号是 KPINB0147EB。同一页还有 S5971、S5972、S3883、S10783、S10784、S11062-35GT 和 S13337-01，是别的前缀，没有放进这一页。` +
          placeS3071,
      ]),
    ],
  },

  {
    id: "s3584",
    date: "2012-01",
    companyId: "hamamatsu",
    category: "product",
    title: "S3584：滨松大感光面积 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。两只共用这一页。手册文件名是 s3204-08_etc_kpin1051e.pdf。pdf 信息里的 Title 是 s3204_etc_kpin1051e10.indd。末页写 Information described in this material is current as of January, 2012。最后一行写 Cat. No. KPIN1051E10 Jan. 2012 DN，记为约 2012 年 1 月。索引 newState 都是 false，是第 68 行和第 69 行。",
    applications: [],
    technologies: [],
    models: [
      page("S3584-08", "2012-01", part("S3584-08"), [
        s3204Page +
          "一级标题写 S3584-08。主图 src 写成 k_s3584-08_pp_xx.jpg.thumb.252.252.jpg。alt 写 Si photodiode product photo。相关产品轮播按 S2744-08、S2744-09、S3204-08、S3204-09、S3584-09、S3588-08、S3588-09 排。链接是 /us/en/product/optical-sensors/photodiodes/si-photodiodes/ 再加型号，没有 target。图注写 Si PIN photodiode 再加型号。S3204-08 的 alt 写 S3204-08 product photo，其余 alt 写 Si photodiode product photo。S2744 和 S3204 已经单独成页。S3588 是别的前缀，没有放进这一页。",
        "规格表感光面积 28 × 28 mm，× 是 U+00D7，两边有空格。封装 Ceramic。封装类别 --。冷却 Non-cooled。反向电压最大 100 V。光谱范围 340 to 1100 nm。峰值 960 nm。光灵敏度典型 0.66 A/W。暗电流最大 30000 pA。截止频率典型 10 MHz。终端电容典型 300 pF。噪声等效功率典型 8.6×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，× 是 U+00D7。" +
          s3584Measure +
          "光谱图是 jpg，data-asset 写成 k_s3204-08_sr_xx,0.jpg，文件名写的是 S3204，逗号在文件名里。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成小写 k-s3204-08-sr-xx%2C0.jpeg，下划线换成连字符，时间戳 1635494119090。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KPINA0041ED.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kpina0041ed.svg，时间戳 1635494578167。" +
          s2744Docs,
        `${indexIntro}这一行是第 68 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Large photosensitive area Si PIN photodiode，photodiode 是单数，产品页二级标题是复数 photodiodes。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s3584-08_pp_xx.jpg。typeNameSort 写成 S03584-0008。类型的值写成 For X-ray，显示写成 For X-ray detection。感光面积的值写成 28 × 28，显示写成 28 × 28 mm。光谱范围的值写成 340 to 1100，显示才补上 nm。光灵敏度 0.66 A/W。暗电流 30000 pA。上升时间的值和显示都写成 --。截止频率的值写成 10，显示写成 10 MHz。终端电容 300 pF。噪声等效功率的值写成 8.6×10<sup>-14</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 569 KB。索引地址 ${index}。另一只放在同一页。`,
        s3584SheetLead +
          "产品页感光面积写成 28 × 28 mm，对得上手册和选型指南。产品页暗电流只写最大 30000 pA，对得上印在两只中间的最大 30 nA，没有写典型 10 nA。产品页光灵敏度 0.66 A/W 对得上 λp，测量条件写 λ=λp。产品页封装类别写成 --。手册窗材料写 Epoxy resin。选型指南这一行窗材料也写 Epoxy resin。" +
          `${guide}第 32 页标题写 Large-area Si PIN photodiodes。说明写 These are photosensors for high energy physics, mainly used with a scintillator being coupled. A long and narrow shape type is also available.。S3584-08 窗材料写 Epoxy resin。S3584-09 窗材料写 None。感光面积 28 × 28、暗电流 30 和终端电容 300 印在这两只中间。耗尽层厚度 0.3、光谱范围 340 to 1100、λ=960 nm 光灵敏度 0.66 和封装 Ceramic 印在 S3204-09 和 S3584-08 中间，位置在 S2744-08 到 S3588-09 这一组的中部。这一页没有截止频率栏，也没有噪声等效功率栏。页脚页码写 32 / 46。表头条件写成 (Typ.Ta=25 °C)，Typ 和 Ta 之间没有空格，° 是 U+00B0。光谱图号 KPINB0277EC，图题方括号写 S3204/S3584 series，方括号内侧各有两个 U+2005。曲线标 S3204/S3584-08 和 S3204/S3584-09。图注写 (Typ. Ta=25 ˚C)，˚ 是 U+02DA，并写 QE=100%，百分号前面没有空格。手册图号是 KPINB0227ED 和 KPINB0264ED。同一页还有 S2744、S3204 和 S3588。S2744 和 S3204 已经单独成页。` +
          placeS3204,
      ]),
      page("S3584-09", "2012-01", part("S3584-09"), [
        s3204Page +
          "一级标题写 S3584-09。主图 src 写成 k_s3584-09_pp_xx.jpg.thumb.252.252.jpg。alt 写 Si photodiode product photo。name=\"description\" 和 og:description 与 S3584-08 相同。锚点比 S3584-08 多一项 Notice。Notice 正文写 The chip of this product is not sealed and is exposed. 下一行写 Parts such as electrodes on the chip are not protected by an enclosure or window and so require especially strict care during handling compared to ordinary products. 再下一行写 Before using this product, always read “Precautions / Unsealed products” described below.。引号是弯引号，“ 是 U+201C，” 是 U+201D。这段 p 后面多一个 </p>。Notice 下面先列未密封产品注意事项 Precautions / Unsealed products，标 373 KB/PDF。相关产品轮播按 S2744-08、S2744-09、S3204-08、S3204-09、S3584-08、S3588-08、S3588-09 排，轮播里有 S3584-08，没有当前型号。链接同样是产品路径，没有 target。S3204-08 的 alt 写 S3204-08 product photo，其余 alt 写 Si photodiode product photo。",
        "规格表感光面积 28 × 28 mm。封装 Ceramic。封装类别 Unsealed。冷却 Non-cooled。反向电压最大 100 V。光谱范围 340 to 1100 nm。峰值 960 nm。光灵敏度典型 0.66 A/W。暗电流最大 30000 pA。截止频率典型 10 MHz。终端电容典型 300 pF。噪声等效功率典型 8.6×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s3584Measure +
          "光谱图是 svg，data-asset 写成 kpinb0264ed.svg，字母是小写。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成 kpinb0264ed.svg，时间戳 1635494748185。外形图 data-asset 写成 kpina0111ea.svg，字母是小写。coreimg 文件名写成 kpina0111ea.svg，时间戳 1635494695822。" +
          "相关文档在金属、陶瓷和塑料产品注意事项后面再列一次未密封产品注意事项 Precautions / Unsealed products，仍标 373 KB/PDF。" +
          s2744Docs,
        `${indexIntro}这一行是第 69 行，newState 是 false。productName 写 Si PIN photodiode。productExp 与 S3584-08 相同，photodiode 是单数。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s3584-09_pp_xx.jpg。typeNameSort 写成 S03584-0009。类型的值写成 For X-ray，显示写成 For X-ray detection。感光面积的值写成 28 × 28，显示写成 28 × 28 mm。光谱范围的值写成 340 to 1100，显示才补上 nm。光灵敏度 0.66 A/W。暗电流 30000 pA。上升时间是 --。截止频率的值写成 10，显示写成 10 MHz。终端电容 300 pF。噪声等效功率的值写成 8.6×10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 Unsealed。冷却 Non-cooled。手册标 569 KB。下一行是第 70 行，S3588-08。S3588-09 是第 71 行，共用 s2744-08_etc_kpin1049e.pdf，是别的前缀。`,
        s3584SheetLead +
          "产品页封装类别写成 Unsealed，对得上手册窗材料。选型指南这一行窗材料写成 None。产品页感光面积仍写成 28 × 28 mm。手册暗电流最大 30 nA 印在两只中间。产品页只写最大 30000 pA。产品页光谱图文件名对得上没有窗的那张，图号 KPINB0264ED。" +
          `${guide}第 32 页这一行窗材料写 None。感光面积、暗电流和终端电容与 S3584-08 印在中间，没有再写一遍。耗尽层、光谱范围、光灵敏度和封装仍落在 S3204-09 和 S3584-08 中间。` +
          placeS3204,
      ]),
    ],
  },

  {
    id: "s3588",
    date: "2011-10",
    companyId: "hamamatsu",
    category: "product",
    title: "S3588：滨松大感光面积 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。两只共用这一页。手册文件名是 s2744-08_etc_kpin1049e.pdf。pdf 信息里的 Title 是 Si PIN photodiode S2744/S3588-08/-09。末页写 Information described in this material is current as of October, 2011。最后一行写 Cat. No. KPIN1049E06 Oct. 2011 DN，记为约 2011 年 10 月。索引 newState 都是 false，是第 70 行和第 71 行。",
    applications: [],
    technologies: [],
    models: [
      page("S3588-08", "2011-10", part("S3588-08"), [
        s3588Page +
          "一级标题写 S3588-08。主图 src 写成 k_s3588-08_pp_xx.jpg.thumb.252.252.jpg。alt 写 Si photodiode product photo。相关产品轮播按 S2744-08、S2744-09、S3204-08、S3204-09、S3584-08、S3584-09、S3588-09 排。链接是 /us/en/product/optical-sensors/photodiodes/si-photodiodes/ 再加型号，没有 target。图注写 Si PIN photodiode 再加型号。S3204-08 的 alt 写 S3204-08 product photo，其余 alt 写 Si photodiode product photo。S2744、S3204 和 S3584 已经单独成页。",
        "规格表感光面积 30 × 3 mm，× 是 U+00D7，两边有空格。封装 Ceramic。封装类别 --。冷却 Non-cooled。反向电压最大 100 V。光谱范围 340 to 1100 nm。峰值 960 nm。光灵敏度典型 0.66 A/W。暗电流最大 10000 pA。截止频率典型 40 MHz。终端电容典型 40 pF。噪声等效功率典型 4.7×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，× 是 U+00D7。" +
          s3584Measure +
          "光谱图是 jpg，data-asset 写成 k_s3588-08_sr_xx,0.jpg，逗号在文件名里。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成小写 k-s3588-08-sr-xx%2C0.jpeg，下划线换成连字符，时间戳 1635494119595。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KPINA0042EC.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kpina0042ec.svg，时间戳 1635494578408。" +
          s2744Docs,
        `${indexIntro}这一行是第 70 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Large photosensitive area Si PIN photodiode，photodiode 是单数，产品页二级标题也是单数 photodiode。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s3588-08_pp_xx.jpg。typeNameSort 写成 S03588-0008。类型的值写成 For X-ray，显示写成 For X-ray detection。感光面积的值写成 30 × 3，显示写成 30 × 3 mm。光谱范围的值写成 340 to 1100，显示才补上 nm。光灵敏度 0.66 A/W。暗电流 10000 pA。上升时间的值和显示都写成 --。截止频率的值写成 40，显示写成 40 MHz。终端电容 40 pF。噪声等效功率的值写成 4.7×10<sup>-14</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 581 KB。索引地址 ${index}。另一只放在同一页。`,
        s3588SheetLead +
          "产品页感光面积写成 30 × 3 mm。手册、外形图和选型指南都写成 3 × 30。产品页暗电流只写最大 10000 pA，对得上印在四只中间的最大 10 nA，没有写典型 3 nA。产品页光灵敏度 0.66 A/W 对得上 λp，测量条件写 λ=λp。产品页截止频率 40 MHz、终端电容 40 pF 对得上印在两只中间的数。产品页封装类别写成 --。手册窗材料写 Epoxy resin。选型指南这一行窗材料也写 Epoxy resin。" +
          `${guide}第 32 页标题写 Large-area Si PIN photodiodes。说明写 These are photosensors for high energy physics, mainly used with a scintillator being coupled. A long and narrow shape type is also available.。S3588-08 窗材料写 Epoxy resin。S3588-09 窗材料写 None。感光面积 3 × 30、暗电流 10 和终端电容 40 印在这两只中间。耗尽层厚度 0.3、光谱范围 340 to 1100、λ=960 nm 光灵敏度 0.66 和封装 Ceramic 印在 S3204-09 和 S3584-08 中间，位置在 S2744-08 到 S3588-09 这一组的中部。这一页没有截止频率栏，也没有噪声等效功率栏。页脚页码写 32 / 46。表头条件写成 (Typ.Ta=25 °C)，Typ 和 Ta 之间没有空格，° 是 U+00B0。光谱图号 KPINB0265EE，图题方括号写 S2744/S3588 series，方括号内侧各有两个 U+2005。曲线标 S2744/S3588-08 和 S2744/S3588-09。图注写 (Typ. Ta=25 ˚C)，˚ 是 U+02DA，并写 QE=100%，百分号前面没有空格。手册图号是 KPINB0265EC。同一页还有 S2744、S3204 和 S3584。这三只已经单独成页。` +
          placeS2744,
      ]),
      page("S3588-09", "2011-10", part("S3588-09"), [
        s3588Page +
          "一级标题写 S3588-09。主图 src 写成 k_s3588-09_pp_xx.jpg.thumb.252.252.jpg。alt 写 Si photodiode product photo。name=\"description\" 和 og:description 与 S3588-08 相同。锚点比 S3588-08 多一项 Notice，排在 Specifications 前面。Notice 正文写 The chip of this product is not sealed and is exposed. 下一行写 Parts such as electrodes on the chip are not protected by an enclosure or window and so require especially strict care during handling compared to ordinary products. 再下一行写 Before using this product, always read “Precautions / Unsealed products” described below.。引号是弯引号，“ 是 U+201C，” 是 U+201D。这段 p 后面多一个 </p>。Notice 下面先列未密封产品注意事项 Precautions / Unsealed products，标 373 KB/PDF。相关产品轮播按 S2744-08、S2744-09、S3204-08、S3204-09、S3584-08、S3584-09、S3588-08 排，轮播里有 S3588-08，没有当前型号。链接同样是产品路径，没有 target。S3204-08 的 alt 写 S3204-08 product photo，其余 alt 写 Si photodiode product photo。",
        "规格表感光面积 30 × 3 mm。封装 Ceramic。封装类别 Unsealed。冷却 Non-cooled。反向电压最大 100 V。光谱范围 340 to 1100 nm。峰值 960 nm。光灵敏度典型 0.66 A/W。暗电流最大 10000 pA。截止频率典型 40 MHz。终端电容典型 40 pF。噪声等效功率典型 4.7×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s3584Measure +
          "光谱图 data-asset 仍是 k_s3588-08_sr_xx,0.jpg，文件名写的是 S3588-08。coreimg 路径改到 S3588-09，文件名仍是 k-s3588-08-sr-xx%2C0.jpeg，时间戳仍是 1635494119595。外形图 data-asset 写成 kpina0109ea.svg，字母是小写。coreimg 文件名写成 kpina0109ea.svg，时间戳 1635494695192。" +
          "相关文档在金属、陶瓷和塑料产品注意事项后面再列一次未密封产品注意事项 Precautions / Unsealed products，仍标 373 KB/PDF。" +
          s2744Docs,
        `${indexIntro}这一行是第 71 行，newState 是 false。productName 写 Si PIN photodiode。productExp 与 S3588-08 相同，photodiode 是单数。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s3588-09_pp_xx.jpg。typeNameSort 写成 S03588-0009。类型的值写成 For X-ray，显示写成 For X-ray detection。感光面积的值写成 30 × 3，显示写成 30 × 3 mm。光谱范围的值写成 340 to 1100，显示才补上 nm。光灵敏度 0.66 A/W。暗电流 10000 pA。上升时间是 --。截止频率的值写成 40，显示写成 40 MHz。终端电容 40 pF。噪声等效功率的值写成 4.7×10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 Unsealed。冷却 Non-cooled。手册标 581 KB。下一行是第 72 行，S3590-08。S3590-09、S3590-18 和 S3590-19 跟在后面，共用 s3590-08_etc_kpin1052e.pdf，是别的前缀。`,
        s3588SheetLead +
          "产品页封装类别写成 Unsealed，对得上手册窗材料。选型指南这一行窗材料写成 None。产品页感光面积仍写成 30 × 3 mm。手册暗电流最大 10 nA 印在四只中间。产品页只写最大 10000 pA。产品页截止频率和终端电容仍对得上印在两只中间的 40 MHz 和 40 pF。" +
          `${guide}第 32 页这一行窗材料写 None。感光面积、暗电流和终端电容与 S3588-08 印在中间，没有再写一遍。耗尽层、光谱范围、光灵敏度和封装仍落在 S3204-09 和 S3584-08 中间。` +
          placeS2744,
      ]),
    ],
  },

  {
    id: "s3590",
    date: "2023-07",
    companyId: "hamamatsu",
    category: "product",
    title: "S3590：滨松大感光面积 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。四只共用这一页。手册文件名是 s3590-08_etc_kpin1052e.pdf。pdf 信息里的 Title 是 Si PIN photodiodes S3590 series。末页写 Information described in this material is current as of July 2023。最后一行写 Cat. No. KPIN1052E12 Jul. 2023 DN，记为约 2023 年 7 月。索引 newState 都是 false，是第 72 行到第 75 行。",
    applications: [],
    technologies: [],
    models: [
      page("S3590-08", "2023-07", part("S3590-08"), [
        s3590Page +
          "name=\"description\" 和 og:description 都写 Features-Low capacitance-High-speed response-High stability-Good energy resolution-Sensitivity matching with BGO and CsI(TI) scintillators。Features 和连字符之间没有空格，连字符后面也没有空格。可见特性五条是 Low capacitance、High-speed response、High stability、Good energy resolution、Sensitivity matching with BGO and CsI(TI) scintillators。CsI(TI) 的 I 是大写。一级标题写 S3590-08。主图 src 写成 k_s3590-08_s3590-18_pp_xx.jpg.thumb.252.252.jpg。alt 写 Si photodiode product photo。相关产品轮播按 S3590-09、S3590-18、S3590-19、S8650 排。链接是 /us/en/product/optical-sensors/photodiodes/si-photodiodes/ 再加型号，没有 target。图注写 Si PIN photodiode 再加型号。前三只 alt 写 Si photodiode product photo。S8650 的 alt 写 S8650 product photo。S8650 是别的前缀，没有放进这一页。",
        "规格表感光面积 10 × 10 mm，× 是 U+00D7，两边有空格。封装 Ceramic。封装类别 --。冷却 Non-cooled。反向电压最大 100 V。光谱范围 340 to 1100 nm。峰值 960 nm。光灵敏度典型 0.66 A/W。暗电流最大 6000 pA。截止频率典型 40 MHz。终端电容典型 40 pF。噪声等效功率典型 3.8×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，× 是 U+00D7。" +
          s3590Measure +
          "光谱图是 jpg，data-asset 写成 k_s3590-08_sr_xx,0.jpg，逗号在文件名里。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成小写 k-s3590-08-sr-xx%2C0.jpeg，下划线换成连字符，时间戳 1635494119835。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KPINA0014EG,0.svg，逗号和 0 在文件名里。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kpina0014eg%2C0.svg，时间戳 1635494542347。" +
          s2744Docs,
        `${indexIntro}这一行是第 72 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Large photosensitive area Si PIN photodiode，photodiode 是单数，产品页二级标题也是单数 photodiode。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s3590-08_s3590-18_pp_xx.jpg。typeNameSort 写成 S03590-0008。类型的值写成 For X-ray，显示写成 For X-ray detection。感光面积的值写成 10 × 10，显示写成 10 × 10 mm。光谱范围的值写成 340 to 1100，显示才补上 nm。光灵敏度 0.66 A/W。暗电流 6000 pA。上升时间的值和显示都写成 --。截止频率的值写成 40，显示写成 40 MHz。终端电容 40 pF。噪声等效功率的值写成 3.8×10<sup>-14</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 561 KB。索引地址 ${index}。另外三只放在同一页。`,
        s3590SheetLead +
          "产品页感光面积写成 10 × 10 mm，对得上手册和选型指南。产品页暗电流只写最大 6000 pA，对得上印在 S3590-08 和 S3590-09 中间的最大 6 nA，没有写典型 2 nA。产品页光灵敏度 0.66 A/W 对得上 λp，测量条件写 λ=λp。选型指南 λ=960 nm 这一列也写 0.66。产品页截止频率 40 MHz、终端电容 40 pF 对得上四只共用的数。产品页封装类别写成 --。手册窗材料写 Epoxy resin。选型指南这一行窗材料也写 Epoxy resin。产品页外形图文件名是 KPINA0014EG,0.svg。手册图号是 KPINA0014EI。" +
          s3590Guide +
          placeS3590,
      ]),
      page("S3590-09", "2023-07", part("S3590-09"), [
        s3590Page +
          "name=\"description\" 和 og:description 都写 Features-Sensitivity matching with BGO and CsI(TI) scintillators-Bare chip type (unsealed)-High quantum efficiency-Low capacitance-High-speed response-High stability-Good energy resolution。Features 和连字符之间没有空格，连字符后面也没有空格。可见特性七条按这个顺序写，CsI(TI) 的 I 是大写。一级标题写 S3590-09。主图 src 写成 k_s3590-09_s3590-19_pp_xx.jpg.thumb.252.252.jpg。alt 写 Si photodiode product photo。" +
          s3590Notice +
          "相关产品轮播按 S3590-08、S3590-18、S3590-19、S8650 排，轮播里有 S3590-08，没有当前型号。链接同样是产品路径，没有 target。前三只 alt 写 Si photodiode product photo。S8650 的 alt 写 S8650 product photo。",
        "规格表感光面积 10 × 10 mm。封装 Ceramic。封装类别 Unsealed。冷却 Non-cooled。反向电压最大 100 V。光谱范围 340 to 1100 nm。峰值 960 nm。光灵敏度典型 0.66 A/W。暗电流最大 6000 pA。截止频率典型 40 MHz。终端电容典型 40 pF。噪声等效功率典型 3.8×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s3590Measure +
          "光谱图是 jpg，data-asset 写成 k_s3590-09_sr_xx,0.jpg。目录名仍是 03_02_Characteristic Chart。coreimg 文件名写成 k-s3590-09-sr-xx%2C0.jpeg，时间戳 1635494120087。外形图 data-asset 写成 KPINA0098EE.svg，字母是大写，没有逗号。coreimg 文件名写成 kpina0098ee.svg，时间戳 1635494542595。" +
          "相关文档在金属、陶瓷和塑料产品注意事项后面再列一次未密封产品注意事项 Precautions / Unsealed products，仍标 373 KB/PDF。" +
          s2744Docs,
        `${indexIntro}这一行是第 73 行，newState 是 false。productName 写 Si PIN photodiode。productExp 与 S3590-08 相同，photodiode 是单数。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s3590-09_s3590-19_pp_xx.jpg。typeNameSort 写成 S03590-0009。类型的值写成 For X-ray，显示写成 For X-ray detection。感光面积的值写成 10 × 10，显示写成 10 × 10 mm。光谱范围的值写成 340 to 1100，显示才补上 nm。光灵敏度 0.66 A/W。暗电流 6000 pA。上升时间是 --。截止频率的值写成 40，显示写成 40 MHz。终端电容 40 pF。噪声等效功率的值写成 3.8×10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 Unsealed。冷却 Non-cooled。手册标 561 KB。`,
        s3590SheetLead +
          "产品页封装类别写成 Unsealed，对得上手册窗材料。选型指南这一行窗材料写成 None。产品页感光面积仍写成 10 × 10 mm。手册暗电流最大 6 nA 印在 S3590-08 和 S3590-09 中间。产品页只写最大 6000 pA。产品页光灵敏度仍是 0.66 A/W。产品页外形图文件名是 KPINA0098EE.svg。手册图号是 KPINA0098EG。" +
          `${guide}第 31 页这一行窗材料写 None。λ=960 nm 的 0.66 和暗电流 6 与 S3590-08 印在中间，没有再写一遍。感光面积、耗尽层、光谱范围、终端电容和封装仍落在 S3590-18 这一行。` +
          placeS3590,
      ]),
      page("S3590-18", "2023-07", part("S3590-18"), [
        s3590Page +
          "name=\"description\" 和 og:description 都写 Features-Sensitivity matching with blue scintillator (LSO, GSO, etc.)-Low capacitance-High-speed response-High stability-Good energy resolution。Features 和连字符之间没有空格，连字符后面也没有空格。可见特性五条按这个顺序写。一级标题写 S3590-18。主图 src 写成 k_s3590-08_s3590-18_pp_xx.jpg.thumb.252.252.jpg，文件名同时写了 S3590-08。alt 写 Si photodiode product photo。相关产品轮播按 S3590-08、S3590-09、S3590-19、S8650 排。链接同样是产品路径，没有 target。前三只 alt 写 Si photodiode product photo。S8650 的 alt 写 S8650 product photo。",
        "规格表感光面积 10 × 10 mm。封装 Ceramic。封装类别 --。冷却 Non-cooled。反向电压最大 100 V。光谱范围 340 to 1100 nm。峰值 960 nm。光灵敏度典型 0.65 A/W。暗电流最大 10000 pA。截止频率典型 40 MHz。终端电容典型 40 pF。噪声等效功率典型 7.6×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s3590Measure +
          "光谱图是 jpg，data-asset 写成 k_s3590-18_sr_xx,0.jpg。coreimg 文件名写成 k-s3590-18-sr-xx%2C0.jpeg，时间戳 1635494120382。外形图 data-asset 仍是 KPINA0014EG,0.svg，和 S3590-08 同一个文件，时间戳仍是 1635494542347。" +
          s2744Docs,
        `${indexIntro}这一行是第 74 行，newState 是 false。productName 写 Si PIN photodiode。productExp 与 S3590-08 相同，photodiode 是单数。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s3590-08_s3590-18_pp_xx.jpg，和 S3590-08 相同。typeNameSort 写成 S03590-0018。类型的值写成 For X-ray，显示写成 For X-ray detection。感光面积的值写成 10 × 10，显示写成 10 × 10 mm。光谱范围的值写成 340 to 1100，显示才补上 nm。光灵敏度 0.65 A/W。暗电流 10000 pA。上升时间是 --。截止频率的值写成 40，显示写成 40 MHz。终端电容 40 pF。噪声等效功率的值写成 7.6×10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 561 KB。`,
        s3590SheetLead +
          "产品页光灵敏度写成 0.65 A/W，对得上这一行的 λp。选型指南 λ=960 nm 这一列也写 0.65。产品页暗电流只写最大 10000 pA，对得上印在 S3590-18 和 S3590-19 中间的最大 10 nA，没有写典型 4 nA。产品页封装类别写成 --。手册窗材料写 Epoxy resin。选型指南这一行窗材料也写 Epoxy resin。产品页外形图仍是 KPINA0014EG,0.svg。手册把 S3590-08 和 S3590-18 画在 KPINA0014EI 上。" +
          `${guide}第 31 页说明把 S3590-18/19 写成 violet sensitivity enhanced type。这一行窗材料写 Epoxy resin。λ=960 nm 写 0.65。暗电流 10 与 S3590-19 印在中间。感光面积、耗尽层、光谱范围、终端电容和封装落在这一行。` +
          placeS3590,
      ]),
      page("S3590-19", "2023-07", part("S3590-19"), [
        s3590Page +
          "name=\"description\" 和 og:description 都写 Features-Sensitivity matching with blue scintillator (LSO, GSO, etc.)-Bare chip type (unsealed)-High quantum efficiency-Low capacitance-High-speed response-High stability-Good energy resolution。Features 和连字符之间没有空格，连字符后面也没有空格。可见特性七条按这个顺序写。一级标题写 S3590-19。主图 src 写成 k_s3590-09_s3590-19_pp_xx.jpg.thumb.252.252.jpg，文件名同时写了 S3590-09。alt 写 Si photodiode product photo。" +
          s3590Notice +
          "相关产品轮播按 S3590-08、S3590-09、S3590-18、S8650 排，轮播里有前三只，没有当前型号。链接同样是产品路径，没有 target。前三只 alt 写 Si photodiode product photo。S8650 的 alt 写 S8650 product photo。",
        "规格表感光面积 10 × 10 mm。封装 Ceramic。封装类别 Unsealed。冷却 Non-cooled。反向电压最大 100 V。光谱范围 340 to 1100 nm。峰值 960 nm。光灵敏度典型 0.58 A/W。暗电流最大 10000 pA。截止频率典型 40 MHz。终端电容典型 40 pF。噪声等效功率典型 7.6×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s3590Measure +
          "光谱图是 jpg，data-asset 写成 k_s3590-19_sr_xx,0.jpg。coreimg 文件名写成 k-s3590-19-sr-xx%2C0.jpeg，时间戳 1635494120617。外形图 data-asset 仍是 KPINA0098EE.svg，和 S3590-09 同一个文件，时间戳仍是 1635494542595。" +
          "相关文档在金属、陶瓷和塑料产品注意事项后面再列一次未密封产品注意事项 Precautions / Unsealed products，仍标 373 KB/PDF。" +
          s2744Docs,
        `${indexIntro}这一行是第 75 行，newState 是 false。productName 写 Si PIN photodiode。productExp 与 S3590-08 相同，photodiode 是单数。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s3590-09_s3590-19_pp_xx.jpg，和 S3590-09 相同。typeNameSort 写成 S03590-0019。类型的值写成 For X-ray，显示写成 For X-ray detection。感光面积的值写成 10 × 10，显示写成 10 × 10 mm。光谱范围的值写成 340 to 1100，显示才补上 nm。光灵敏度 0.58 A/W。暗电流 10000 pA。上升时间是 --。截止频率的值写成 40，显示写成 40 MHz。终端电容 40 pF。噪声等效功率的值写成 7.6×10<sup>-14</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 Unsealed。冷却 Non-cooled。手册标 561 KB。下一行是第 76 行，S3883。它和 S3071、S3072、S3399 共用 s3071_etc_kpin1044e.pdf。那三只已经单独成页。S3883 是别的前缀。`,
        s3590SheetLead +
          "产品页封装类别写成 Unsealed，对得上手册窗材料。选型指南这一行窗材料写成 None。选型指南说明只把 S3590-19 写成 unsealed type，没有在这句里写 S3590-09。产品页光灵敏度写成 0.58 A/W，对得上这一行的 λp。选型指南 λ=960 nm 这一列也写 0.58。产品页暗电流只写最大 10000 pA。手册最大 10 nA 印在 S3590-18 和 S3590-19 中间。产品页外形图仍是 KPINA0098EE.svg。手册把 S3590-09 和 S3590-19 画在 KPINA0098EG 上。" +
          `${guide}第 31 页这一行窗材料写 None。λ=960 nm 写 0.58。暗电流 10 与 S3590-18 印在中间，没有再写一遍。感光面积、耗尽层、光谱范围、终端电容和封装仍落在 S3590-18 这一行。` +
          placeS3590,
      ]),
    ],
  },

  {
    id: "s3883",
    date: "2025-04",
    companyId: "hamamatsu",
    category: "product",
    title: "S3883：滨松大面积高速 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s3071_etc_kpin1044e.pdf。pdf 信息里的 Title 是空的。末页写 Information described in this material is current as of April, 2025。最后一行写 Cat. No. KPIN1044E08 Apr. 2025 DN，记为约 2025 年 4 月。索引 newState 是 false，是第 76 行。",
    applications: [],
    technologies: [],
    models: [
      page("S3883", "2025-04", part("S3883"), [
        s3399Page +
          "一级标题写 S3883。主图 src 写成 k_s3883_pp_xx.jpg.thumb.252.252.jpg。alt 写 S3883 product photo。正文写 The S3883 is a Si PIN photodiode having a relatively large photosensitive area yet it offers excellent frequency response at 300 MHz. This photodiode is suitable for FSO(free space optics) and high-speed pulsed light detection.。is 和 a 之间是一个空格。FSO 和左括号之间没有空格。name=\"description\" 和 og:description 都把 detection. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格：Features-Photosensitive area size: φ1.5 mm-Cutoff frequency: 300 MHz (VR=20 V)-High reliability: TO-5 metal package。可见特性三条是 Photosensitive area size: φ1.5 mm、Cutoff frequency: 300 MHz (V<sub>R</sub>=20 V)、High reliability: TO-5 metal package。φ 是 U+03C6。截止频率这一条的 R 写成下标。相关产品轮播只列 C8366。链接是 /us/en/product/optical-sensors/photodiodes/photosensor-amplifier/C8366.html，没有 target。alt 写 C8366, -01 product photo，图注写 Photosensor amplifier C8366，文件名是 k_c8366_pp_xx.jpg。C8366 不在这一索引上，没有另开一页。",
        "规格表感光面积 φ1.5 mm，φ 是 U+03C6。封装 Metal。封装类别 TO-5。冷却 Non-cooled。反向电压最大 30 V。光谱范围 320 to 1000 nm。峰值 840 nm。光灵敏度典型 0.58 A/W。暗电流最大 1000 pA。截止频率典型 300 MHz。终端电容典型 6 pF。噪声等效功率典型 6.7×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，× 是 U+00D7。" +
          s3883Measure +
          "光谱图是 jpg，data-asset 写成 k_s3071_sr_xx,0.jpg，文件名写的是 S3071，逗号在文件名里。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成小写 k-s3071-sr-xx%2C0.jpeg，下划线换成连字符，时间戳 1635494118440。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 k_s3883_do_xx,0.jpg，逗号和 0 在文件名里。目录名是 03_03_Dimensional Outline，Outline 的 O 是大写，Dimensional 和 Outline 之间有一个空格。coreimg 文件名写成小写 k-s3883-do-xx%2C0.jpeg，时间戳 1635494281713。" +
          s1226Docs,
        `${indexIntro}这一行是第 76 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Large area, high-speed Si PIN photodiode。产品页二级标题也是这一句。thumbAlt 写 S3883 product photo。缩略图文件名是 k_s3883_pp_xx.jpg。typeNameSort 写成 S03883。类型的值和显示都写成 --。感光面积的值写成 φ1.5，显示写成 φ1.5 mm。光谱范围的值写成 320 to 1000，显示才补上 nm。光灵敏度 0.58 A/W。暗电流 1000 pA。上升时间的值和显示都写成 --。截止频率的值写成 300，显示写成 300 MHz。终端电容 6 pF。噪声等效功率的值写成 6.7×10<sup>-15</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-5。冷却 Non-cooled。手册标 597 KB。索引地址 ${index}。下一行是第 77 行，S3994-01。它用 s3994-01_kpin1057e.pdf，是别的前缀。`,
        s3883SheetLead +
          "产品页光灵敏度写成 0.58 A/W，测量条件写 λ=780 nm，对得上印在 S3399 和 S3883 中间的 780 nm 这一列。手册 λp 是 0.6 A/W。产品页峰值写成 840 nm，光谱范围写成 320 to 1000 nm，对得上印在这两只中间的数。产品页暗电流只写最大 1000 pA，对得上这一行最大 1.0 nA，没有写典型 0.05 nA。产品页截止频率 300 MHz、终端电容 6 pF 对得上这一行，条件是 *5，VR=20 V。产品页反向电压最大 30 V，对得上印在 S3399 和 S3883 中间的 30 V。产品页封装类别写成 TO-5。手册结构表的 TO-5 印在 S3399 这一行，S3883 的封装格没有词。手册特性写 TO-5/8 metal package。产品页特性写成 TO-5 metal package。产品页外形图文件名是 k_s3883_do_xx,0.jpg。手册图号是 KPINA0025ED。" +
          `${guide}第 16 页标题写 High-speed response Si PIN photodiodes。小标题写 100 MHz to less than 1 GHz。说明写 These Si PIN photodiodes have a large photosensitive area (ϕ0.79 to ϕ3 mm) yet deliver excellent frequency response characteristics.。S3883 这一行感光面积 ϕ1.5，ϕ 是 U+03D5。截止频率的数字 300 和终端电容 6 印在 S3399 和 S3883 中间。条件 (VR=20 V) 印在 S3883 这一行，截止频率和终端电容各有一处。λ=660 nm 的 0.45、λ=780 nm 的 0.58 和封装 TO-5 印在 S3399 和 S3883 中间。这一页没有暗电流栏，也没有峰值栏。页脚页码写 16 / 46。表头条件写成 (Typ. Ta=25 °C)，° 是 U+00B0。图题方括号写 S5971, S5972, S3399, S3883, S13337-01，方括号内侧各有两个 U+2005。曲线标 S3399, S3883。图号 KPINB0316EE。图注写 QE=100%，百分号前面没有空格。手册图号是 KPINB0147EB。同一页还有 S5971、S5972、S3399、S10783、S10784、S11062-35GT 和 S13337-01。S3399 已经单独成页。其余是别的前缀，没有放进这一页。` +
          placeS3071,
      ]),
    ],
  },

  {
    id: "s3994-01",
    date: "2012-01",
    companyId: "hamamatsu",
    category: "product",
    title: "S3994-01：滨松光功率计用 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s3994-01_kpin1057e.pdf。pdf 信息里的 Title 是 Si PIN photodiode S3994-01。末页写 Information described in this material is current as of January, 2012。最后一行写 Cat. No. KPIN1057E03 Jan. 2012 DN，记为约 2012 年 1 月。索引 newState 是 false，是第 77 行。",
    applications: [],
    technologies: [],
    models: [
      page("S3994-01", "2012-01", part("S3994-01"), [
        s3994Page +
          "一级标题写 S3994-01。主图 src 写成 k_s3994-01_pp_xx.jpg.thumb.252.252.jpg。alt 写 Si photodiode product photo。正文写 The S3994-01 is a Si PIN photodiode designed for optical power meters. The flat glass used as the light input window is less susceptible to scratches than resin windows, allowing easy handling.。less 和 susceptible 之间有一个空格。可见特性三条是 Thin package (1.4 mm max.)、High sensitivity: 0.25 A/W typ. (λ=400 nm)、Large photosensitive area: 10 × 10 mm。λ 是 U+03BB。× 是 U+00D7。",
        "规格表感光面积 10 × 10 mm，× 是 U+00D7。封装 Ceramic。封装类别 --。冷却 Non-cooled。反向电压最大 50 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.65 A/W。暗电流最大 10000 pA。截止频率典型 20 MHz。终端电容典型 40 pF。" +
          s3994Measure +
          "光谱图是 jpg，data-asset 写成 k_s3994-01_sr_xx,0.jpg，逗号在文件名里。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成小写 k-s3994-01-sr-xx%2C0.jpeg，下划线换成连字符，时间戳 1635494121436。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 k_s3994-01_do_xx,0.jpg，逗号和 0 在文件名里。目录名是 03_03_Dimensional Outline，Outline 的 O 是大写，Dimensional 和 Outline 之间有一个空格。coreimg 文件名写成小写 k-s3994-01-do-xx%2C0.jpeg，时间戳 1635494286456。" +
          s1226Docs,
        `${indexIntro}这一行是第 77 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Si PIN photodiode for optical power meters。产品页二级标题也是这一句。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s3994-01_pp_xx.jpg。typeNameSort 写成 S03994-0001。类型的值和显示都写成 --。感光面积的值写成 10 × 10，显示写成 10 × 10 mm，× 是 U+00D7。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.65 A/W。暗电流 10000 pA。上升时间的值和显示都写成 --。截止频率的值写成 20，显示写成 20 MHz。终端电容 40 pF。噪声等效功率的值和显示都写成 --。封装 Ceramic，封装类别 --。冷却 Non-cooled。手册标 286 KB。索引地址 ${index}。下一行是第 78 行，S4011-06DS。它和 S5627-01、S4797-01、S2833-01、S6931-01 共用 s5627-01_etc_kspd1025e.pdf。S2833-01 已经单独成页。S4011-06DS 是别的前缀。`,
        s3994SheetLead +
          "产品页光灵敏度写成 0.65 A/W，测量条件写 λ=λp，对得上手册 λ=λp 典型 0.65 A/W。手册 λ=400 nm 最小 0.20 A/W、典型 0.25 A/W。产品页特性写 0.25 A/W typ. (λ=400 nm)，规格表没有写这一列。产品页暗电流只写最大 10000 pA，对得上手册最大 10 nA，没有写典型 3 nA。产品页截止频率 20 MHz、终端电容 40 pF 对得上，条件是 VR=30 V。手册截止频率还写 RL=50 Ω 和 -3 dB。产品页反向电压最大 50 V，对得上 VR max 50 V。产品页封装写成 Ceramic，封装类别 --。手册外形图标 Ceramic，没有单独的封装表。产品页外形图文件名是 k_s3994-01_do_xx,0.jpg。手册图号是 KPINA0078EA。" +
          `${guide}第 36 页标题写 Special application Si photodiodes。小标题写 Violet and blue sensitivity enhanced type。说明分成三行：These are photodiodes、for violet and blue laser、diode detection.。S3994-01 这一行截止频率 20，条件 (VR=30 V)。感光面积 10 × 10，× 是 U+00D7，两边有空格。峰值 960。光灵敏度 0.25，条件 (λ=400 nm)。暗电流最大 10，条件 (VR=30 V)。终端电容 40，条件 (VR=30 V)。表头终端电容写 f=1 MHz，1 和 M 之间有空格。封装 Ceramic。表头条件写成 (Typ. Ta=25 °C)，° 是 U+00B0。页脚页码写 36 / 46。图题方括号写 S3994-01，方括号内侧各有两个 U+2005。图注写 (Typ. Ta=25 ˚C)，˚ 是 U+02DA，并写 QE=100%，百分号前面没有空格。图号 KPINB0198EB。手册图号是 KPINB0198EA。同一页还有 S5973-02 和 S9195。S5973-02 的感光面积写成 ϕ0.4，ϕ 是 U+03D5。S9195 的感光面积写成 5×5，× 两边没有空格。这两只的图题方括号写 S5973-02, S9195，方括号内侧各有两个 U+2005。图号 KSPDB0425EA。S5973-02 索引是第 92 行，手册是 s5971_etc_kpin1025e.pdf。S9195 索引是第 123 行，手册是 s9195_kpin1068e.pdf。两只都是别的前缀，没有放进这一页。` +
          placeS3994,
      ]),
    ],
  },

  {
    id: "s4011-06ds",
    date: "2023-01",
    companyId: "hamamatsu",
    category: "product",
    title: "S4011-06DS：滨松透明塑料封装光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s5627-01_etc_kspd1025e.pdf。pdf 信息里的 Title 是 Si photodiodes S5627-01, S4797-01, S2388-01, etc.。末页写 Information described in this material is current as of January 2023。最后一行写 Cat. No. KSPD1025E10 Jan. 2023 DN，记为约 2023 年 1 月。索引 newState 是 false，是第 78 行。",
    applications: [],
    technologies: [],
    models: [
      page("S4011-06DS", "2023-01", part("S4011-06DS"), [
        s4011Page +
          "一级标题写 S4011-06DS。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Photodiode molded into clear plastic package。主图 src 写成 k_s4011-06ds_pp_xx.jpg.thumb.252.252.jpg。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。",
        "规格表感光面积 1.3 × 1.3 mm，× 是 U+00D7，两边有空格。封装 Plastic。封装类别 --。冷却 Non-cooled。反向电压最大 10 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.58 A/W。暗电流最大 10 pA。上升时间典型 0.5 μs，μ 是 U+03BC。终端电容典型 200 pF。" +
          s4011Measure +
          "光谱图是 svg，data-asset 写成 KSPDB0129EE.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kspdb0129ee.svg，时间戳 1635494709849。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KSPDA0163ED.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kspda0163ed.svg，时间戳 1739420742895。" +
          s2833Docs01,
        `${indexIntro}这一行是第 78 行，newState 是 false。productName 写 Si photodiode。productExp 写 Photodiode molded into clear plastic package。产品页二级标题也是这一句。thumbAlt 是 null。缩略图文件名是 k_s4011-06ds_pp_xx.jpg。typeNameSort 写成 S04011-0006DS。类型的值和显示都写成 --。感光面积的值写成 1.3 × 1.3，显示写成 1.3 × 1.3 mm，× 是 U+00D7。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.58 A/W。暗电流 10 pA。上升时间的值写成 0.5，显示写成 0.5 μs，μ 是 U+03BC。截止频率是 --。终端电容 200 pF。噪声等效功率是 --。封装 Plastic，封装类别 --。冷却 Non-cooled。手册标 678 KB。索引地址 ${index}。下一行是第 79 行，S4707-01。它用 s4707-01_kpin1070e.pdf，是别的前缀。`,
        s4011SheetLead +
          "产品页感光面积写成 1.3 × 1.3 mm，对得上结构表这一行。产品页上升时间写成 0.5 μs，终端电容写成 200 pF，对得上电特性表印在 S4011-06DS 这一行的 0.5 µs 和 200 pF。产品页峰值 960 nm、光灵敏度 0.58 A/W、暗电流 10 pA 印在 S2833-01 这一行，没有印在 S4011-06DS 这一行。产品页光谱范围写成 320 to 1100 nm。手册 320 to 印在 S2833-04 和 S2833-01 中间，1100 印在 S2833-01 和 S4011-06DS 中间。产品页没有写短路电流 1.9 µA，也没有写分流电阻典型 250 GΩ。产品页反向电压最大 10 V，对得上印在六只中间的 10 V。产品页封装写成 Plastic，封装类别 --。手册把 Surface mount type 印在 S2833-01 和 S4011-06DS 中间。产品页外形图文件名是 KSPDA0163ED.svg。手册图号是 KSPDA0163ED。" +
          `${guide}第 14 页小标题写 For visible to near IR range。说明写 These photodiodes have sensitivity in the visible to near infrared range.。S4011-06DS 这一行只写感光面积 1.3 × 1.3，× 是 U+00D7。光谱范围、峰值、光灵敏度和暗电流没有印在这一行。下一行 S1787-08 写 320 to 1100、峰值 960、λ=λp 的 0.58、暗电流 10 和 Plastic。S1787 已经单独成页，没有放进这一页。页脚页码写 14 / 46。图题一行写 S4011-06DS, S1787-08, S2833-01/-04，下一行写 S16765-01MS, S16838-02MS, S16840-02MS。图注写 (Typ. Ta=25 ˚C)，˚ 是 U+02DA，并写 QE=100%，百分号前面没有空格。图号 KSPDB0279EH 印在这一带上方。另一处图题写 S4011-06DS, S1787-08, S2833-01/-04，图号 KSPDB0286EF。手册图号是 KSPDB0129EE。同一页上方图题方括号写 S1787-12, S4797-01，方括号内侧各有两个 U+2005。S2833 已经单独成页。S4797-01、S16765-01MS、S16838-02MS 和 S16840-02MS 是别的前缀，没有放进这一页。` +
          placeS2833,
      ]),
    ],
  },

  {
    id: "s4707-01",
    date: "2026-04",
    companyId: "hamamatsu",
    category: "product",
    title: "S4707-01：滨松普通测光用 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s4707-01_kpin1070e.pdf。pdf 信息里的 Title 是 Si PIN photodiode S4707-01。末页写 Information described in this material is current as of April 2026。右侧写 Cat. No. KPIN1070E03，下一行写 Apr. 2026 DN，再写 Created in Japan，记为约 2026 年 4 月。索引 newState 是 false，是第 79 行。",
    applications: [],
    technologies: [],
    models: [
      page("S4707-01", "2026-04", part("S4707-01"), [
        s4707Page +
          "一级标题写 S4707-01。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Si PIN photodiode for general photometry。主图 src 写成 k_s4707-01_pp_xx.jpg.thumb.252.252.jpg。",
        "规格表感光面积 2.4 × 2.8 mm，× 是 U+00D7，两边有空格。封装 Plastic。封装类别 --。冷却 Non-cooled。反向电压最大 20 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.6 A/W。暗电流最大 5000 pA。截止频率典型 20 MHz。终端电容典型 14 pF。" +
          s4707Measure +
          "光谱图是 jpg，img 没有 alt。data-asset 写成 k_s4707-01_sr_xx,0.jpg，逗号在文件名里。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成小写 k-s4707-01-sr-xx%2C0.jpeg，下划线换成连字符，时间戳 1635494122473。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。img 没有 alt。data-asset 写成 KPINA0099.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kpina0099.svg，时间戳 1775810270480。" +
          s1226Docs,
        `${indexIntro}这一行是第 79 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Si PIN photodiode for general photometry。产品页二级标题也是这一句。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s4707-01_pp_xx.jpg。typeNameSort 写成 S04707-0001。类型的值和显示都写成 --。感光面积的值写成 2.4 × 2.8，显示写成 2.4 × 2.8 mm，× 是 U+00D7。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.6 A/W。暗电流 5000 pA。上升时间的值和显示都写成 --。截止频率的值写成 20，显示写成 20 MHz。终端电容 14 pF。噪声等效功率的值和显示都写成 --。封装 Plastic，封装类别 --。冷却 Non-cooled。手册标 377 KB。索引地址 ${index}。下一行是第 80 行，S4797-01。它和 S5627-01、S2833-01、S6931-01、S4011-06DS 共用 s5627-01_etc_kspd1025e.pdf。S2833 和 S4011-06DS 已经单独成页。S4797-01 是别的前缀。`,
        s4707SheetLead +
          "产品页光灵敏度写成 0.6 A/W，测量条件写 λ=960 nm。手册条件写 λ=λp，最小 0.5 A/W，典型 0.6 A/W。产品页没有写最小 0.5 A/W，也没有写短路电流 6.6 µA。产品页暗电流只写最大 5000 pA，对得上手册最大 5 nA，没有写典型 0.08 nA。产品页截止频率 20 MHz、终端电容 14 pF 对得上典型值。手册截止频率还写 RL=50 Ω、-3 dB 和 λ=780 nm。手册终端电容还有最大 30 pF。产品页反向电压最大 20 V，对得上 VR max 20 V。产品页封装写成 Plastic，封装类别 --。手册特性写 Clear plastic package 和 4-pin DIP type，没有单独的封装表。产品页特性写 Photosensitive area: 2.4 × 2.8 mm。手册特性写 Active area: 2.35 × 2.75 mm。产品页外形图文件名是 KPINA0099.svg。手册图号是 KPINA0099EC。" +
          `${guide}第 17 页标题写 High-speed response Si PIN photodiodes。小标题写 Cutoff frequency，下一行写 10 MHz to less than 100 MHz。说明写 A wide variety of types are provided including a low-cost plastic package type and a visible-cut type.。S4707-01 这一行感光面积 2.4 × 2.8，× 是 U+00D7。λ=660 nm 写 0.4，λ=780 nm 写 0.48。截止频率 20，条件 (VR=10 V)。终端电容 14，条件也是 (VR=10 V)。封装 Plastic。这一页没有暗电流栏，也没有峰值栏。页脚页码写 17 / 46。表头终端电容写 f=1 MHz，1 和 M 之间有空格。图题方括号写 S4707-01, S2506 series，方括号内侧各有两个 U+2005。图注写 (Typ. Ta=25 ˚C)，˚ 是 U+02DA。曲线标 S4707-01。图上写 QE=100%，百分号前面没有空格。图号 KPINB0354EC。手册图号是 KPINB0299EB。同一页还有 S6775、S6967、S8385、S8729 和 S2506。S2506 已经单独成页。其余是别的前缀，没有放进这一页。` +
          placeS4707,
      ]),
    ],
  },

  {
    id: "s4797-01",
    date: "2023-01",
    companyId: "hamamatsu",
    category: "product",
    title: "S4797-01：滨松抑制红外的透明塑料封装光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s5627-01_etc_kspd1025e.pdf。pdf 信息里的 Title 是 Si photodiodes S5627-01, S4797-01, S2388-01, etc.。末页写 Information described in this material is current as of January 2023。最后一行写 Cat. No. KSPD1025E10 Jan. 2023 DN，记为约 2023 年 1 月。索引 newState 是 false，是第 80 行。",
    applications: [],
    technologies: [],
    models: [
      page("S4797-01", "2023-01", part("S4797-01"), [
        s4797Page +
          "一级标题写 S4797-01。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Si Photodiode molded into clear plastic package。主图 src 写成 k_s4797-01_pp_xx.jpg.thumb.252.252.jpg。",
        "规格表感光面积 1.3 × 1.3 mm，× 是 U+00D7，两边有空格。封装 Plastic。封装类别 --。冷却 Non-cooled。反向电压最大 10 V。光谱范围 320 to 1000 nm。峰值 720 nm。光灵敏度典型 0.4 A/W。暗电流最大 20 pA。上升时间典型 0.2 μs，μ 是 U+03BC。终端电容典型 50 pF。" +
          s4797Measure +
          "光谱图是 svg，data-asset 写成 KSPDB0129EE.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kspdb0129ee.svg，时间戳 1635494709849。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KSPDA0121EC.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kspda0121ec.svg，时间戳 1739420787887。" +
          s4797Docs,
        `${indexIntro}这一行是第 80 行，newState 是 false。productName 写 Si photodiode。productExp 写 Si Photodiode molded into clear plastic package，Photodiode 的 P 是大写。产品页二级标题也是这一句。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s4797-01_pp_xx.jpg。typeNameSort 写成 S04797-0001。类型的值和显示都写成 --。感光面积的值写成 1.3 × 1.3，显示写成 1.3 × 1.3 mm，× 是 U+00D7。光谱范围的值写成 320 to 1000，显示才补上 nm。光灵敏度 0.4 A/W。暗电流 20 pA。上升时间的值写成 0.2，显示写成 0.2 μs，μ 是 U+03BC。截止频率的值和显示都写成 --。终端电容 50 pF。噪声等效功率的值和显示都写成 --。封装 Plastic，封装类别 --。冷却 Non-cooled。手册标 678 KB。索引地址 ${index}。下一行是第 81 行，S5106。它用 s5106_etc_kpin1033e.pdf，是别的前缀。`,
        s4797SheetLead +
          "产品页感光面积写成 1.3 × 1.3 mm，对得上结构表第三行。产品页峰值 720 nm、光灵敏度 0.4 A/W、暗电流 20 pA、上升时间 0.2 μs、终端电容 50 pF。手册光谱图号 KSPDB0129EE 的曲线标成 S2833-01/-04 和 S4011-06DS。手册光谱页还列出 S4797-01。" +
          `${guide}第 14 页光谱范围 320 to 1000、暗电流 20 和封装 Plastic 印在 S1787-12 和 S4797-01 中间。峰值 650、λ=λp 的 0.35 和感光面积 2.4 × 2.8 写在 S1787-12 这一行，不是这一只。图题方括号写 S1787-12, S4797-01，方括号内侧各有两个 U+2005。图注写 (Typ. Ta=25 ˚C)，˚ 是 U+02DA。图号 KSPDB0279EH。手册图号是 KSPDB0129EE。S1787 已经单独成页。页脚页码写 14 / 46。` +
          placeS2833,
      ]),
    ],
  },

  {
    id: "s5106",
    date: "2024-12",
    companyId: "hamamatsu",
    category: "product",
    title: "S5106：滨松表面贴装芯片载体 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s5106_etc_kpin1033e.pdf。末页写 Information described in this material is current as of December 2024。最后一行写 Cat. No. KPIN1033E14 Dec. 2024 DN，记为约 2024 年 12 月。索引 newState 是 false，是第 81 行。",
    applications: [],
    technologies: [],
    models: [
      page("S5106", "2024-12", part("S5106"), [
        s5106Page +
          "一级标题写 S5106。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Chip carrier package for surface mount。正文写 The S5106 is a Si PIN photodiode sealed in chip carrier packages suitable for surface mount using automated solder reflow techniques. This photodiode has a large photosensitive area, making it suitable for spatial light transmission where a wide field-of-view angle is required. Other applications include POS scanners, power meters and analytical instruments.。主图 src 写成 k_s5106_pp_xx.jpg.thumb.252.252.jpg。",
        "规格表感光面积 5.0 × 5.0 mm，× 是 U+00D7，两边有空格。封装 Ceramic。封装类别 Surface mount type。冷却 Non-cooled。反向电压最大 30 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.72 A/W。暗电流最大 5000 pA。截止频率典型 20 MHz。终端电容典型 40 pF。噪声等效功率典型 1.6×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，× 是 U+00D7。" +
          s5106Measure +
          "光谱图是 svg，data-asset 写成 kpinb0165eb.svg，字母是小写。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kpinb0165eb.svg，时间戳 1635494707754。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KPINA0002EG.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kpina0002eg.svg，时间戳 1635494543110。" +
          s5106Docs,
        `${indexIntro}这一行是第 81 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Chip carrier package for surface mount。产品页二级标题也是这一句。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s5106_pp_xx.jpg。typeNameSort 写成 S05106。类型的值和显示都写成 --。感光面积的值写成 5.0 × 5.0，显示写成 5.0 × 5.0 mm，× 是 U+00D7。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.72 A/W。暗电流 5000 pA。上升时间的值和显示都写成 --。截止频率的值写成 20，显示写成 20 MHz。终端电容 40 pF。噪声等效功率的值写成 1.6×10<sup>-14</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 Surface mount type。冷却 Non-cooled。手册标 870 KB。索引地址 ${index}。下一行是第 82 行，S5107。它共用这份手册，是别的前缀。`,
        s5106SheetLead +
          "产品页感光面积写成 5.0 × 5.0 mm。手册写成 5 × 5 mm。产品页暗电流只写最大 5000 pA，对得上这一行最大 5 nA，没有写典型 0.4 nA。产品页截止频率 20 MHz、终端电容 40 pF、噪声等效功率 1.6×10<sup>-14</sup> 对得上这一行。产品页光灵敏度写成 0.72 A/W，测量条件写 λ=λp。" +
          placePin,
      ]),
    ],
  },

  {
    id: "s5107",
    date: "2024-12",
    companyId: "hamamatsu",
    category: "product",
    title: "S5107：滨松表面贴装芯片载体 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。与 S5106 共用 s5106_etc_kpin1033e.pdf。末页写 Information described in this material is current as of December 2024。最后一行写 Cat. No. KPIN1033E14 Dec. 2024 DN，记为约 2024 年 12 月。索引 newState 是 false，是第 82 行。",
    applications: [],
    technologies: [],
    models: [
      page("S5107", "2024-12", part("S5107"), [
        s5107Page +
          "一级标题写 S5107。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Chip carrier package for surface mount。正文写 The S5107 is a Si PIN photodiode sealed in chip carrier package suitable for surface mount using automated solder reflow techniques. This photodiode has a large active area, making it suitable for spatial light transmission where a wide field-of-view angle is required. Other applications include POS scanners, power meters and analytical instruments.。package 是单数。主图 src 写成 k_s5107_pp_xx.jpg.thumb.252.252.jpg。",
        "规格表感光面积 10 × 10 mm，× 是 U+00D7，两边有空格。封装 Ceramic。封装类别 Surface mount type。冷却 Non-cooled。反向电压最大 30 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.72 A/W。暗电流最大 10000 pA。截止频率典型 10 MHz。终端电容典型 150 pF。噪声等效功率典型 2.4×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，× 是 U+00D7。" +
          s5106Measure +
          "光谱图是 jpg，img 没有 alt。data-asset 写成 k_s5106_sr_xx,0.jpg，文件名写的是 S5106，逗号在文件名里。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成小写 k-s5106-sr-xx%2C0.jpeg，下划线换成连字符，时间戳 1635494122944。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KPINA0013ED.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kpina0013ed.svg，时间戳 1635494578919。" +
          s5106Docs,
        `${indexIntro}这一行是第 82 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Chip carrier package for surface mount。产品页二级标题也是这一句。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s5107_pp_xx.jpg。typeNameSort 写成 S05107。类型的值和显示都写成 --。感光面积的值写成 10 × 10，显示写成 10 × 10 mm，× 是 U+00D7。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.72 A/W。暗电流 10000 pA。上升时间的值和显示都写成 --。截止频率的值写成 10，显示写成 10 MHz。终端电容 150 pF。噪声等效功率的值写成 2.4×10<sup>-14</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 Surface mount type。冷却 Non-cooled。手册标 870 KB。索引地址 ${index}。下一行是第 83 行，S5627-01。它用 s5627-01_etc_kspd1025e.pdf，是别的前缀。`,
        s5107SheetLead +
          "产品页感光面积写成 10 × 10 mm，对得上手册 10 × 10 mm。产品页暗电流只写最大 10000 pA，对得上这一行最大 10 nA，没有写典型 0.9 nA。产品页截止频率 10 MHz、终端电容 150 pF、噪声等效功率 2.4×10<sup>-14</sup> 对得上这一行。产品页光灵敏度写成 0.72 A/W，测量条件写 λ=λp。" +
          placePin,
      ]),
    ],
  },

  {
    id: "s5627-01",
    date: "2023-01",
    companyId: "hamamatsu",
    category: "product",
    title: "S5627-01：滨松可见光透明塑料封装光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s5627-01_etc_kspd1025e.pdf。pdf 信息里的 Title 是 Si photodiodes S5627-01, S4797-01, S2388-01, etc.。末页写 Information described in this material is current as of January 2023。最后一行写 Cat. No. KSPD1025E10 Jan. 2023 DN，记为约 2023 年 1 月。索引 newState 是 false，是第 83 行。",
    applications: [],
    technologies: [],
    models: [
      page("S5627-01", "2023-01", part("S5627-01"), [
        s5627Page +
          "一级标题写 S5627-01。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Photodiode molded into clear plastic package。主图 src 写成 k_s5627-01_pp_xx.jpg.thumb.252.252.jpg。",
        "规格表感光面积 1.3 × 1.3 mm，× 是 U+00D7，两边有空格。封装 Plastic。封装类别 --。冷却 Non-cooled。反向电压最大 10 V。光谱范围 320 to 840 nm。峰值 540 nm。光灵敏度典型 0.3 A/W。暗电流最大 50 pA。上升时间典型 2 μs，μ 是 U+03BC。终端电容典型 700 pF。" +
          s5627Measure +
          "光谱图是 svg，data-asset 写成 KSPDB0129EE.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kspdb0129ee.svg，时间戳 1635494709849。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KSPDA0119EC.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kspda0119ec.svg，时间戳 1739490493068。" +
          s5627Docs,
        `${indexIntro}这一行是第 83 行，newState 是 false。productName 写 Si photodiode。productExp 写 Photodiode for visible range (Filterless type)。产品页二级标题写成 Photodiode molded into clear plastic package，没有 for visible range。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s5627-01_pp_xx.jpg。typeNameSort 写成 S05627-0001。类型的值和显示都写成 --。感光面积的值写成 1.3 × 1.3，显示写成 1.3 × 1.3 mm，× 是 U+00D7。光谱范围的值写成 320 to 840，显示才补上 nm。光灵敏度 0.3 A/W。暗电流 50 pA。上升时间的值写成 2，显示写成 2 μs，μ 是 U+03BC。截止频率的值和显示都写成 --。终端电容 700 pF。噪声等效功率的值和显示都写成 --。封装 Plastic，封装类别 --。冷却 Non-cooled。手册标 678 KB。索引地址 ${index}。下一行是第 84 行，S5821。它用 s5821_series_kpin1010e.pdf，是别的前缀。`,
        s5627SheetLead +
          "产品页感光面积写成 1.3 × 1.3 mm，对得上结构表第一行。产品页峰值 540 nm、光灵敏度 0.3 A/W、光谱范围 320 to 840 nm，对得上无滤光片的可见光这一档。S4797-01、S2833 和 S4011-06DS 已经单独成页。S6931-01 是别的前缀，没有放进这一页。" +
          placeS2833,
      ]),
    ],
  },

  {
    id: "s5821",
    date: "2017-09",
    companyId: "hamamatsu",
    category: "product",
    title: "S5821：滨松高速 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。四只共用这一页。手册文件名是 s5821_series_kpin1010e.pdf。末页写 Information described in this material is current as of September 2017。最后一行写 Cat. No. KPIN1010E03 Sep. 2017 DN，记为约 2017 年 9 月。索引 newState 都是 false，是第 84 行到第 87 行。",
    applications: [],
    technologies: [],
    models: [
      page("S5821", "2017-09", part("S5821"), [
        s5821Page +
          "一级标题写 S5821。当前面包屑的 aria-label 写 Si PIN photodiode S5821。主图 alt 写 Si PIN photodiode  S5821，photodiode 和型号之间有两个空格。主图 src 写成 k_s5821_pp_xx.jpg.thumb.252.252.jpg。相关产品轮播按 S5821-01、S5821-02、S5821-03 排。链接是 /us/en/product/optical-sensors/photodiodes/si-photodiodes/ 再加型号，没有 target。S5821-01 的 alt 写 Si photodiode product photo。S5821-02 的 alt 写 s5821。S5821-03 的 alt 写 S5821-03 product photo。文件名没有 .thumb。",
        "规格表感光面积 φ1.2 mm，φ 是 U+03C6。封装 Metal。封装类别 TO-18。冷却 Non-cooled。反向电压最大 20 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.52 A/W。暗电流最大 2000 pA。截止频率典型 25 MHz。终端电容典型 3 pF。噪声等效功率典型 6.7×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，× 是 U+00D7。" +
          s5821Measure +
          "光谱图是 jpg，data-asset 写成 k_s5821_sr_xx,0.jpg，逗号在文件名里。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成小写 k-s5821-sr-xx%2C0.jpeg，下划线换成连字符，时间戳 1635494123448。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KPINA0074EC.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kpina0074ec.svg，时间戳 1635494543608。" +
          s5821Docs,
        `${indexIntro}这一行是第 84 行，newState 是 false。productName 写 Si PIN photodiode。productExp 与二级标题相同。thumbAlt 写 Si PIN photodiode  S5821，中间有两个空格。缩略图文件名是 k_s5821_pp_xx.jpg。typeNameSort 写成 S05821。类型的值和显示都写成 --。感光面积的值写成 φ1.2，显示写成 φ1.2 mm。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.52 A/W。暗电流 2000 pA。上升时间是 --。截止频率的值写成 25，显示写成 25 MHz。终端电容 3 pF。噪声等效功率的值写成 6.7×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-18。冷却 Non-cooled。手册标 563 KB。索引地址 ${index}。另外三只放在同一页。下一行是第 85 行，S5821-01。`,
        s5821SheetLead +
          "产品页光灵敏度写成 0.52 A/W，测量条件写 λ=780 nm，对得上手册 780 nm 这一列。手册 λp 是 0.6 A/W。产品页暗电流只写最大 2000 pA，对得上最大 2 nA，没有写典型 0.05 nA。产品页外形图文件名是 KPINA0074EC.svg。手册图号也是 KPINA0074EC。窗材料是 K，硼硅玻璃，没有透镜。" +
          placeS5821,
      ]),
      page("S5821-01", "2017-09", part("S5821-01"), [
        s5821Page +
          "一级标题写 S5821-01。正文把型号写成 S5821-01。主图 src 写成 k_s5821-01_pp_xx.jpg.thumb.252.252.jpg。alt 写 Si photodiode product photo。",
        "规格表与 S5821 相同，封装类别写成 TO-18，后面是 br，再接 with lens，18 和 with 之间没有空格。外形图 data-asset 写成 KPINA0075EB.svg。coreimg 时间戳 1635494525523。光谱图仍是 k_s5821_sr_xx,0.jpg，时间戳仍是 1635494123448。" +
          s5821Docs,
        `${indexIntro}这一行是第 85 行，newState 是 false。typeNameSort 写成 S05821-0001。thumbAlt 写 Si photodiode product photo。封装类别的值写成 TO-18<br>with lens，显示也是这一串。其余规格与 S5821 相同。`,
        "手册窗材料是 L，透镜型硼硅玻璃。短路电流 12 μA。手册外形图号 KPINA0075EB，产品页资源名相同。" +
          placeS5821,
      ]),
      page("S5821-02", "2017-09", part("S5821-02"), [
        s5821Page +
          "一级标题写 S5821-02。主图 src 写成 k_s5821-02_pp_xx.jpg.thumb.252.252.jpg。alt 写 s5821，字母是小写。",
        "规格表封装类别写成 TO-18，没有 with lens。外形图 data-asset 写成 KPINA0022EB.svg。coreimg 时间戳 1635494525773。" +
          s5821Docs,
        `${indexIntro}这一行是第 86 行，newState 是 false。typeNameSort 写成 S05821-0002。thumbAlt 写 s5821。封装类别 TO-18。`,
        "手册窗材料是 K，与 S5821 相同。短路电流 1.1 μA。手册外形图号是 KPINA0022EC。产品页资源名是 KPINA0022EB.svg，最后一个字母是 B，不是 C。" +
          placeS5821,
      ]),
      page("S5821-03", "2017-09", part("S5821-03"), [
        s5821Page +
          "一级标题写 S5821-03。主图 src 写成 k_s5821-03_pp_xx.jpg.thumb.252.252.jpg。alt 写 S5821-03 product photo。",
        "规格表封装类别与 S5821-01 相同，写成 TO-18，br 后面接 with lens。外形图 data-asset 写成 KPINA0046EB.svg。coreimg 时间戳 1635494526033。" +
          s5821Docs,
        `${indexIntro}这一行是第 87 行，newState 是 false。typeNameSort 写成 S05821-0003。thumbAlt 写 S5821-03 product photo。封装类别写成 TO-18<br>with lens。下一行是第 88 行，S5971。它用 s5971_etc_kpin1025e.pdf，是别的前缀。`,
        "手册窗材料是 L。短路电流 12 μA。手册外形图号 KPINA0046EB，产品页资源名相同。" +
          placeS5821,
      ]),
    ],
  },

  {
    id: "s5971",
    date: "2019-11",
    companyId: "hamamatsu",
    category: "product",
    title: "S5971：滨松 100 MHz Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s5971_etc_kpin1025e.pdf。末页写 Information described in this material is current as of November, 2019。最后一行写 Cat. No. KPIN1025E10 Nov. 2019 DN，记为约 2019 年 11 月。索引 newState 是 false，是第 88 行。",
    applications: [],
    technologies: [],
    models: [
      page("S5971", "2019-11", part("S5971"), [
        s5971Page +
          "一级标题写 S5971。二级标题写在 span class=\"Txt__Limit\" 里，是一行：High-speed response (100 MHz)。正文写 The S5971 is a high-speed Si PIN photodiode designed for visible to near infrared light detection. This photodiode provides wideband characteristics at a low bias, making them suitable for optical communications and other high-speed photometry.。主图 src 写成 k_s5971_pp_xx.jpg.thumb.252.252.jpg。",
        "规格表感光面积 φ1.2 mm，φ 是 U+03C6。封装 Metal。封装类别 TO-18。冷却 Non-cooled。反向电压最大 20 V。光谱范围 320 to 1060 nm。峰值 920 nm。光灵敏度典型 0.55 A/W。暗电流最大 1000 pA。截止频率典型 100 MHz。终端电容典型 3 pF。噪声等效功率典型 7.4×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，× 是 U+00D7。" +
          s5971Measure +
          "光谱图是 jpg，data-asset 写成 k_s5971_sr_xx,0.jpg，逗号在文件名里。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成小写 k-s5971-sr-xx%2C0.jpeg，下划线换成连字符，时间戳 1635494124214。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KPINA0022EB.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kpina0022eb.svg，时间戳 1635494525773。" +
          s5971Docs,
        `${indexIntro}这一行是第 88 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 High-speed response (100 MHz)。产品页二级标题也是这一句。thumbAlt 写 Si PIN photodiode  S5971 product photo，photodiode 和型号之间有两个空格。缩略图文件名是 k_s5971_pp_xx.jpg。typeNameSort 写成 S05971。类型的值和显示都写成 --。感光面积的值写成 φ1.2，显示写成 φ1.2 mm。光谱范围的值写成 320 to 1060，显示才补上 nm。光灵敏度 0.55 A/W。暗电流 1000 pA。上升时间是 --。截止频率的值写成 100，显示写成 100 MHz。终端电容 3 pF。噪声等效功率的值写成 7.4×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-18。冷却 Non-cooled。手册标 864 KB。索引地址 ${index}。下一行是第 89 行，S5972。它共用这份手册，是别的前缀。索引 productExp 写成 High-speed responseb (500 MHz)，response 和 b 连在一起。`,
        s5971SheetLead +
          "产品页光灵敏度写成 0.55 A/W，测量条件写 λ=780 nm。产品页峰值写成 920 nm。产品页暗电流只写最大 1000 pA，对得上这一行最大 1 nA，没有写典型 0.07 nA。产品页截止频率 100 MHz、终端电容 3 pF、噪声等效功率 7.4×10<sup>-15</sup> 对得上标 *3 的这一行。产品页外形图文件名是 KPINA0022EB.svg。手册也列出 KPINA0022EB。" +
          placeS5971,
      ]),
    ],
  },

  {
    id: "s5972",
    date: "2019-11",
    companyId: "hamamatsu",
    category: "product",
    title: "S5972：滨松 500 MHz Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。与 S5971 共用 s5971_etc_kpin1025e.pdf。末页写 Information described in this material is current as of November, 2019。最后一行写 Cat. No. KPIN1025E10 Nov. 2019 DN，记为约 2019 年 11 月。索引 newState 是 false，是第 89 行。",
    applications: [],
    technologies: [],
    models: [
      page("S5972", "2019-11", part("S5972"), [
        s5972Page +
          "一级标题写 S5972。二级标题写在 span class=\"Txt__Limit\" 里，是一行：High-speed response (500 MHz)。正文把型号写成 S5972，其余句子和 S5971 相同，仍写 making them。主图 src 写成 k_s5972_pp_xx.jpg.thumb.252.252.jpg。",
        "规格表感光面积 φ0.8 mm，φ 是 U+03C6。封装 Metal。封装类别 TO-18。冷却 Non-cooled。反向电压最大 20 V。光谱范围 320 to 1000 nm。峰值 800 nm。光灵敏度典型 0.55 A/W。暗电流最大 500 pA。截止频率典型 500 MHz。终端电容典型 3 pF。噪声等效功率典型 3.1×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，× 是 U+00D7。" +
          s5971Measure +
          "光谱图是 jpg，data-asset 写成 k_s5971_sr_xx,0.jpg，文件名写的是 S5971，逗号在文件名里。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成小写 k-s5971-sr-xx%2C0.jpeg，下划线换成连字符，时间戳 1635494124214。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KPINA0022EB.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kpina0022eb.svg，时间戳 1635494525773。" +
          s5971Docs,
        `${indexIntro}这一行是第 89 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 High-speed responseb (500 MHz)，response 和 b 连在一起。产品页二级标题没有这个 b。thumbAlt 写 S5972 product photo。缩略图文件名是 k_s5972_pp_xx.jpg。typeNameSort 写成 S05972。类型的值和显示都写成 --。感光面积的值写成 φ0.8，显示写成 φ0.8 mm。光谱范围的值写成 320 to 1000，显示才补上 nm。光灵敏度 0.55 A/W。暗电流 500 pA。上升时间是 --。截止频率的值写成 500，显示写成 500 MHz。终端电容 3 pF。噪声等效功率的值写成 3.1×10<sup>-15</sup>，显示补上 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-18。冷却 Non-cooled。手册标 864 KB。索引地址 ${index}。下一行是第 90 行，S5973。它共用这份手册，是别的前缀。`,
        s5972SheetLead +
          "产品页光灵敏度写成 0.55 A/W，测量条件写 λ=780 nm。产品页峰值写成 800 nm。产品页暗电流只写最大 500 pA，对得上这一行最大 0.5 nA，没有写典型 0.01 nA。产品页截止频率 500 MHz、终端电容 3 pF、噪声等效功率 3.1×10<sup>-15</sup> 对得上标 *3 的这一行。产品页光谱图和外形图的文件名都和 S5971 相同。" +
          placeS5971,
      ]),
    ],
  },

  {
    id: "s5973",
    date: "2019-11",
    companyId: "hamamatsu",
    category: "product",
    title: "S5973：滨松 1 GHz Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。三只共用这一页，手册与 S5971 相同，是 s5971_etc_kpin1025e.pdf。末页写 Information described in this material is current as of November, 2019。最后一行写 Cat. No. KPIN1025E10 Nov. 2019 DN，记为约 2019 年 11 月。索引 newState 都是 false，是第 90 行到第 92 行。",
    applications: [],
    technologies: [],
    models: [
      page("S5973", "2019-11", part("S5973"), [
        s5973Page +
          "一级标题写 S5973。二级标题写在 span class=\"Txt__Limit\" 里，是一行：High-speed response (1 GHz)。当前面包屑的 aria-label 写 Si PIN photodiode S5973。正文写 The S5973 is，仍写 making them。主图 src 写成 k_s5973_pp_xx.jpg.thumb.252.252.jpg。alt 写 S5973 product photo。特性第一条写 High-speed response: 1 GHz (V<sub>R</sub>=3.3 V)。",
        "规格表感光面积 φ0.4 mm，φ 是 U+03C6。封装 Metal。封装类别 TO-18。冷却 Non-cooled。反向电压最大 20 V。光谱范围 320 to 1000 nm。峰值 760 nm。光灵敏度典型 0.51 A/W。暗电流最大 100 pA。截止频率典型 1000 MHz。终端电容典型 1.6 pF。噪声等效功率典型 1.1×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，× 是 U+00D7。" +
          s5971Measure +
          "测量条件把截止频率写成 V<sub>R</sub>=10 V。特性第一条写成 V<sub>R</sub>=3.3 V。光谱图是 jpg，data-asset 写成 k_s5971_sr_xx,0.jpg，文件名写的是 S5971。coreimg 时间戳 1635494124214。外形图 data-asset 写成 KPINA0022EB.svg。coreimg 时间戳 1635494525773。" +
          s5971Docs,
        `${indexIntro}这一行是第 90 行，newState 是 false。productExp 写 High-speed response (1 GHz)。产品页二级标题也是这一句。thumbAlt 写 S5973 product photo。typeNameSort 写成 S05973。感光面积的值写成 φ0.4。截止频率的值写成 1000，显示写成 1000 MHz。噪声等效功率的值写成 1.1×10<sup>-15</sup>。封装类别 TO-18。另外两只放在同一页。`,
        s5973SheetLead +
          "产品页峰值写成 760 nm，光灵敏度 0.51 A/W，条件 λ=780 nm。暗电流最大 100 pA，对得上最大 0.1 nA。手册短路电流这一行是 0.09 µA。产品页外形图文件名和 S5971 相同，是 KPINA0022EB.svg。" +
          placeS5971,
      ]),
      page("S5973-01", "2019-11", part("S5973-01"), [
        s5973Page +
          "一级标题写 S5973-01。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Photodiode with mini-lens, high-speed response (1 GHz)。aria-label 写 Si PIN photodiode S5973-01。正文在 The S5973-01 is 之后多一句：The mini-lens type photodiode can be efficiently coupled to an optical fiber.。主图 src 写成 k_s5973-01_pp_xx.jpg.thumb.252.252.jpg。alt 写 S5973-01 product photo。",
        "规格表数字与 S5973 相同。封装类别写成 TO-18，后面是 br，再接 with lens，18 和 with 之间没有空格。外形图 data-asset 写成 KPINA0023EA.svg。coreimg 时间戳 1635494526302。光谱图仍是 k_s5971_sr_xx,0.jpg。" +
          s5971Docs,
        `${indexIntro}这一行是第 91 行，newState 是 false。productExp 写 Photodiode with mini-lens, high-speed response (1 GHz)。产品页二级标题也是这一句。typeNameSort 写成 S05973-0001。thumbAlt 写 S5973-01 product photo。封装类别的值写成 TO-18<br>with lens。`,
        "手册把这一只写成 mini-lens type (S5973-01)。短路电流 0.42 µA。手册外形图号 KPINA0023EA，产品页资源名相同。噪声等效功率与 S5973 同为 1.1 × 10-15。" +
          placeS5971,
      ]),
      page("S5973-02", "2019-11", part("S5973-02"), [
        s5973Page +
          "一级标题写 S5973-02。二级标题与 S5973 相同，写 High-speed response (1 GHz)。aria-label 写 Si PIN photodiode S5973-02。正文写 This photodiode provides violet enhanced sensitivity, making it suitable for violet laser detection.。name=\"description\" 在 High reliability 前面多一条 High sensitivity: 0.3 A/W, QE=91% (λ=410 nm)，百分号前面没有空格。可见特性也有这一条，R 仍是下标只出现在 3.3 V 那一条。主图 src 写成 k_s5973_pp_xx.jpg.thumb.252.252.jpg，文件名是 S5973。alt 写 S5973 product photo。",
        "规格表光灵敏度典型 0.42 A/W。噪声等效功率典型 1.9×10<sup>-15</sup> W/Hz<sup>1/2</sup>。其余与 S5973 相同，封装类别是 TO-18，没有 with lens。外形图 data-asset 写成 KPINA0061EB.svg。coreimg 时间戳 1635494526591。" +
          s5971Docs,
        `${indexIntro}这一行是第 92 行，newState 是 false。productExp 写 High-speed response (1 GHz)，没有写紫光增强。typeNameSort 写成 S05973-0002。thumbAlt 写 S5973 product photo。光灵敏度 0.42 A/W。噪声等效功率的值写成 1.9×10<sup>-15</sup>。下一行是第 93 行，S6036。它用 s6036_series_kpin1078e.pdf，是别的前缀。`,
        "手册把这一只写成 violet sensitivity enhanced type (S5973-02)，并写 0.3 A/W, QE=91 % (λ=410 nm)，百分号前面有空格。短路电流 0.07 µA。噪声等效功率 1.9 × 10-15，标 *2 和 *4。手册外形图号 KPINA0061EB，产品页资源名相同。" +
          placeS5971,
      ]),
    ],
  },

  {
    id: "s6036",
    date: "2020-04",
    companyId: "hamamatsu",
    category: "product",
    title: "S6036：滨松 φ7 mm 透镜塑料封装 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。两只共用这一页。手册文件名是 s6036_series_kpin1078e.pdf。末页写 Information described in this material is current as of April 2020。最后一行写 Cat. No. KSPD1078E03 Apr. 2020 DN，记为约 2020 年 4 月。索引 newState 都是 false，是第 93 行和第 94 行。",
    applications: [],
    technologies: [],
    models: [
      page("S6036", "2020-04", part("S6036"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 都写 The S6036 is a Si PIN photodiode molded into a plastic package with a Φ7 mm lens.，Φ 是 U+03A6。Features 和连字符之间没有空格。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：φ7 mm lens plastic package，φ 是 U+03C6。没有正文段，描述只在 description 里。特性四条写在同一个 p 里，Features 是粗体，后面是 br。每条另起一行，行首是连字符，后面是一个普通空格：Plastic package with φ7 mm lens、High-speed response: 25 MHz typ. (V<sub>R</sub>=12 V, λ=850 nm)、High sensitivity: 0.56 A/W (λ=λp)、Directivity: ±25° (half angle)。± 是 U+00B1，° 是 U+00B0。产品页没有写应用栏。下载标 539 KB/PDF。面包屑 aria-label 写 Si PIN photodiode S6036。主图 alt 写 S6036 product photo。主图 src 写成 k_s6036_pp_xx.jpg.thumb.252.252.jpg。相关产品这一块是空的。" +
          "一级标题写 S6036。",
        "规格表感光面积 φ7.0 mm。封装 Plastic。封装类别 With lens。冷却 Non-cooled。反向电压最大 20 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.56 A/W。暗电流最大 10000 pA。截止频率典型 25 MHz。终端电容典型 15 pF。没有噪声等效功率这一行。" +
          s6036Measure +
          "光谱图是 svg，data-asset 写成 KPINB0350.svg，没有 EB。coreimg 文件名写成小写 kpinb0350.svg，时间戳 1721959101645。外形图 data-asset 写成 KPINA0047EB.svg。coreimg 时间戳 1635494526838。" +
          s6036Docs,
        `${indexIntro}这一行是第 93 行，newState 是 false。productExp 写 7 mm diameter lens plastic package。产品页二级标题写成 φ7 mm lens plastic package。typeNameSort 写成 S06036。thumbAlt 写 S6036 product photo。感光面积的值写成 φ7.0。光谱范围 320 to 1100。噪声等效功率是 --。封装类别 With lens。另一只放在同一页。`,
        s6036SheetLead +
          "产品页光灵敏度写成 0.56 A/W，测量条件写 λ=960 nm，对得上 λp。产品页没有写短路电流 30 μA，也没有写半角以外的指向性数字。手册光谱图号是 KPINB0350EB。产品页资源名没有 EB。" +
          placeS6036,
      ]),
      page("S6036-01", "2020-04", part("S6036-01"), [
        "产品页没有写发布日期。没有 name=\"description\"，也没有 og:description。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。型号区 class 含 Type--Migration。二级标题与 S6036 相同，写 φ7 mm lens plastic package。特性比 S6036 多一条 Visible-cut type。其余四条相同，R 仍是下标。产品页没有写应用栏。下载标 539 KB/PDF。aria-label 写 Si PIN photodiode S6036-01。主图 src 写成 k_s6036-01_pp_xx.jpg.thumb.252.252.jpg。alt 写 S6036-01 product photo。" +
          "一级标题写 S6036-01。",
        "规格表感光面积 φ7.0 mm。封装 Plastic。封装类别 With lens。冷却 Non-cooled。没有反向电压这一行。光谱范围 760 to 1100 nm。峰值 960 nm。光灵敏度典型 0.56 A/W。暗电流最大 10000 pA。截止频率典型 25 MHz。终端电容典型 15 pF。没有噪声等效功率这一行。" +
          s6036Measure +
          "光谱图和外形图的 data-asset、时间戳与 S6036 相同，仍是 KPINB0350.svg 和 KPINA0047EB.svg。" +
          s6036Docs,
        `${indexIntro}这一行是第 94 行，newState 是 false。productExp 与 S6036 相同，写 7 mm diameter lens plastic package。typeNameSort 写成 S06036-0001。thumbAlt 写 S6036-01 product photo。光谱范围的值写成 760 to 1100。下一行是第 95 行，S6775。它用 s2506-02_etc_kpin1048e.pdf，是别的前缀。`,
        "手册把这一只写成 visible-cut package。典型光谱范围 760 to 1100 nm，对得上产品页。短路电流典型 17 μA。暗电流最大仍是 10 nA。手册另有光谱图号 KPINB0351EB，产品页没有改用这个文件名。" +
          placeS6036,
      ]),
    ],
  },

  {
    id: "s6775",
    date: "2024-05",
    companyId: "hamamatsu",
    category: "product",
    title: "S6775：滨松塑料单列直插 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。两只共用这一页。手册文件名是 s2506-02_etc_kpin1048e.pdf。末页写 Information described in this material is current as of May 2024。最后一行写 Cat. No. KPIN1048E12 May 2024 DN，记为约 2024 年 5 月。索引 newState 都是 false，是第 95 行和第 96 行。",
    applications: [],
    technologies: [],
    models: [
      page("S6775", "2024-05", part("S6775"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 写 The S6775 is a Si PIN photodiode with large photosensitive area, molded into a clear plastic SIP for detecting near infrared range.。Features 和连字符之间没有空格，连字符后面有一个空格。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Plastic SIP (single in-line package)。特性六条：Visible to near infrared range、High sensitivity、High-speed response、Large photosensitive area、Plastic package: 7 × 7.8 mm、Photosensitive area size: 5.5 × 4.8 mm。× 是 U+00D7，两边有空格。产品页没有写应用栏。下载标 659 KB/PDF。aria-label 写 Si PIN photodiode S6775。主图 src 写成 k_s6775_pp_xx.jpg.thumb.252.252.jpg。alt 写 Si photodiode product photo。相关产品轮播列 S6775-01。" +
          "一级标题写 S6775。",
        "规格表感光面积 5.5 × 4.8 mm。封装 Plastic。封装类别 --。冷却 Non-cooled。反向电压最大 20 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.55 A/W。暗电流最大 10000 pA。截止频率典型 15 MHz。终端电容典型 40 pF。噪声等效功率典型 1.8×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s6775Measure +
          "光谱图是 svg，data-asset 写成 KPINB0349ED.svg。coreimg 时间戳 1635494125496。外形图 data-asset 写成 KPINA0084EF.svg。coreimg 时间戳 1635494648798。" +
          s5971Docs,
        `${indexIntro}这一行是第 95 行，newState 是 false。productExp 写 Plastic SIP (single in-line package)。产品页二级标题也是这一句。typeNameSort 写成 S06775。thumbAlt 写 Si photodiode product photo。感光面积 5.5 × 4.8。光谱范围 320 to 1100。噪声等效功率 1.8×10<sup>-14</sup>。另一只放在同一页。`,
        s6775SheetLead +
          "产品页光灵敏度写成 0.55 A/W，测量条件写 λ=780 nm。产品页暗电流只写最大 10000 pA，对得上标 *2 的最大 10 nA。产品页外形图文件名是 KPINA0084EF.svg。手册图号也是 KPINA0084EF。光谱图号是 KPINB0349ED。" +
          placeS6775,
      ]),
      page("S6775-01", "2024-05", part("S6775-01"), [
        "产品页没有写发布日期。name=\"description\" 写 molded into a visible-cut plastic SIP for detecting near infrared range only.。特性第一条写成 Visible-cut，第四条写成 Large active area，不是 Large photosensitive area。其余封装尺寸和感光面积与 S6775 相同。二级标题相同。aria-label 写 Si PIN photodiode S6775-01。主图 src 写成 k_s2506-04_pp_xx.jpg.thumb.252.252.jpg，文件名是 S2506-04。alt 写 Si photodiode product photo。相关产品轮播列 S6775。" +
          "一级标题写 S6775-01。",
        "规格表感光面积 5.5 × 4.8 mm。封装 Plastic。封装类别 --。光谱范围 700 to 1100 nm。峰值 960 nm。光灵敏度典型 0.68 A/W。暗电流最大 10000 pA。截止频率典型 15 MHz。终端电容典型 40 pF。噪声等效功率典型 1.9×10<sup>-14</sup> W/Hz<sup>1/2</sup>。反向电压最大 20 V。" +
          s6775Measure +
          "光谱图和外形图的 data-asset、时间戳与 S6775 相同。" +
          s5971Docs,
        `${indexIntro}这一行是第 96 行，newState 是 false。productExp 与 S6775 相同。typeNameSort 写成 S06775-0001。光谱范围的值写成 700 to 1100。光灵敏度 0.68 A/W。噪声等效功率 1.9×10<sup>-14</sup>。下一行是第 97 行，S6801。它用 s6801_etc_kpin1046e.pdf，是别的前缀。`,
        "手册把这一只和 S6967-01 写成 visible-cut。产品页光谱范围 700 to 1100 nm。噪声等效功率 1.9 × 10-14 标 *2。短路电流 21 µA。" +
          placeS6775,
      ]),
    ],
  },

  {
    id: "s6801",
    date: "2022-05",
    companyId: "hamamatsu",
    category: "product",
    title: "S6801：滨松 φ14 mm 透镜塑料封装 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。两只共用这一页。手册文件名是 s6801_etc_kpin1046e.pdf。末页写 Information described in this material is current as of May 2022。最后一行写 Cat. No. KPIN1046E05 May 2022 DN，记为约 2022 年 5 月。索引 newState 都是 false，是第 97 行和第 98 行。",
    applications: [],
    technologies: [],
    models: [
      page("S6801", "2022-05", part("S6801"), [
        "产品页没有写发布日期。没有 name=\"description\"，也没有 og:description。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：φ14 mm lens plastic package，φ 是 U+03C6。特性五条：Clear type、Plastic packages with φ14 mm lens、Directivity: 35° (half angle)、Photosensitive area size: φ14 mm (lens diameter)、Effective photosensitive area: 150 mm<sup>2</sup>。° 是 U+00B0，35 和度之间没有空格。产品页没有写应用栏。下载标 468 KB/PDF。aria-label 写 Si PIN photodiode S6801。主图 src 写成 k_s6968_pp_xx.jpg.thumb.252.252.jpg，文件名是 S6968。alt 写 Si photodiode product photo。相关产品轮播按 S6801-01、S6968、S6968-01 排。" +
          "一级标题写 S6801。",
        "规格表感光面积 φ14 mm。封装 Plastic。封装类别 With lens。冷却 Non-cooled。反向电压最大 20 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.63 A/W。暗电流最大 10000 pA。截止频率典型 15 MHz。终端电容典型 40 pF。没有噪声等效功率这一行。" +
          s6801Measure +
          "光谱图是 svg，data-asset 写成 KPINB0345.svg，没有 EB。coreimg 时间戳 1733899734973。外形图 data-asset 写成 KPINA0044EC,0.svg，逗号在文件名里。coreimg 文件名写成 kpina0044ec%2C0.svg，时间戳 1635494543858。" +
          s5971Docs,
        `${indexIntro}这一行是第 97 行，newState 是 false。productExp 写 φ14 mm lens plastic package。产品页二级标题也是这一句。typeNameSort 写成 S06801。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s6968_pp_xx.jpg。感光面积的值写成 φ14。光谱范围 320 to 1100。光灵敏度 0.63 A/W。噪声等效功率是 --。另一只放在同一页。`,
        s6801SheetLead +
          "产品页光灵敏度写成 0.63 A/W，测量条件写 λ=960 nm。手册特性把 0.63 A/W 的条件写成 λ=850 nm。手册光谱图号是 KPINB0345EB。产品页资源名没有 EB。外形图号是 KPINA0044EC。" +
          placeS6801,
      ]),
      page("S6801-01", "2022-05", part("S6801-01"), [
        "产品页没有写发布日期。name=\"description\" 写 The S6801-01 is a Si PIN photodiode molded into a visible-cut plastic package with a φ14 mm lens.。Features 和连字符之间没有空格，连字符后面有一个空格。特性第一条写成 Visible-cut type，没有 Clear type。二级标题与 S6801 相同。aria-label 写 Si PIN photodiode S6801-01。主图 src 写成 k_s6968-01_pp_xx.jpg.thumb.252.252.jpg，文件名是 S6968-01。alt 写 Si photodiode product photo。相关产品轮播按 S6801、S6968、S6968-01 排。" +
          "一级标题写 S6801-01。",
        "规格表感光面积 φ14 mm。封装 Plastic。封装类别 With lens。反向电压最大 20 V。光谱范围 700 to 1100 nm。峰值 960 nm。光灵敏度典型 0.55 A/W。暗电流最大 10000 pA。截止频率典型 15 MHz。终端电容典型 40 pF。没有噪声等效功率这一行。" +
          s6801Measure +
          "光谱图和外形图的 data-asset、时间戳与 S6801 相同。" +
          s5971Docs,
        `${indexIntro}这一行是第 98 行，newState 是 false。productExp 与 S6801 相同。typeNameSort 写成 S06801-0001。光谱范围的值写成 700 to 1100。光灵敏度 0.55 A/W。下一行是第 99 行，S6931-01。它用 s5627-01_etc_kspd1025e.pdf，是别的前缀。`,
        "手册把这一只写成 visible-cut package。光谱范围 700 to 1100 nm，典型光灵敏度 0.55 A/W，对得上产品页。S6968-01 是别的前缀，没有放进这一页。" +
          placeS6801,
      ]),
    ],
  },

  {
    id: "s6931-01",
    date: "2023-01",
    companyId: "hamamatsu",
    category: "product",
    title: "S6931-01：滨松抑制红外的透明塑料封装光电二极管",
    summary:
      "产品页没有写发布日期。手册与 S5627-01 相同，是 s5627-01_etc_kspd1025e.pdf。末页写 Information described in this material is current as of January 2023。最后一行写 Cat. No. KSPD1025E10 Jan. 2023 DN，记为约 2023 年 1 月。索引 newState 是 false，是第 99 行。",
    applications: [],
    technologies: [],
    models: [
      page("S6931-01", "2023-01", part("S6931-01"), [
        "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 都写 Features-Visible to near IR range (Suppressed IR sensitivity type)。Features 和连字符之间没有空格，连字符后面也没有空格。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Si photodiode molded into clear plastic package。没有正文段。特性一条：Visible to near IR range (Suppressed IR sensitivity type)。产品页没有写应用栏。下载标 678 KB/PDF。aria-label 写 Si photodiode S6931-01。主图 src 写成 k_s2833-04_pp_xx.jpg.thumb.252.252.jpg，文件名是 S2833-04。alt 写 Si photodiode product photo。相关产品这一块是空的。" +
          "一级标题写 S6931-01。",
        "规格表感光面积 2.4 × 2.8 mm，× 是 U+00D7，两边有空格。封装 Plastic。封装类别 --。冷却 Non-cooled。反向电压最大 10 V。光谱范围 320 to 1000 nm。峰值 720 nm。光灵敏度典型 0.48 A/W。暗电流最大 20 pA。上升时间典型 0.5 μs，μ 是 U+03BC。终端电容典型 200 pF。" +
          s6931Measure +
          "光谱图是 svg，data-asset 写成 KSPDB0129EE.svg。coreimg 时间戳 1635494709849。外形图 data-asset 写成 KSPDA0184EB.svg。coreimg 时间戳 1739421743516。" +
          s5971Docs,
        `${indexIntro}这一行是第 99 行，newState 是 false。productExp 写 Si photodiode molded into clear plastic package, for visible to NIR range, ，range 后面是逗号和一个空格。产品页二级标题没有 for visible to NIR range。typeNameSort 写成 S06931-0001。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s2833-04_pp_xx.jpg。感光面积 2.4 × 2.8。光谱范围 320 to 1000。上升时间 0.5 μs。截止频率是 --。下一行是第 100 行，S6967。它用 s2506-02_etc_kpin1048e.pdf，是别的前缀。`,
        s6931SheetLead +
          "产品页峰值 720 nm、光灵敏度 0.48 A/W，对得上抑制红外这一组。产品页暗电流最大 20 pA，上升时间 0.5 μs，终端电容 200 pF。外形图文件名是 KSPDA0184EB.svg，和手册图号相同。S2833-04 已经单独成页，主图却用了它的照片。" +
          placeS2833,
      ]),
    ],
  },

  {
    id: "s6967",
    date: "2024-05",
    companyId: "hamamatsu",
    category: "product",
    title: "S6967：滨松塑料单列直插 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。两只共用这一页。手册与 S6775 相同，是 s2506-02_etc_kpin1048e.pdf。末页写 Information described in this material is current as of May 2024。最后一行写 Cat. No. KPIN1048E12 May 2024 DN，记为约 2024 年 5 月。索引 newState 都是 false，是第 100 行和第 101 行。",
    applications: [],
    technologies: [],
    models: [
      page("S6967", "2024-05", part("S6967"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。name=\"description\" 写 molded into a clear plastic SIP for detecting visible to near infrared range.。Features 和连字符之间没有空格，连字符后面有一个空格。二级标题写在 span class=\"Txt__Limit\" 里，是一行：Plastic SIP (single in-line package)。特性五条：Visible to near infrared range、High sensitivity、High-speed response、Plastic package: 7 × 7.8 mm、Large photosensitive area: 5.5 × 4.8 mm。× 是 U+00D7。产品页没有写应用栏。下载标 659 KB/PDF。aria-label 写 Si PIN photodiode S6967。主图 src 写成 k_s6775_pp_xx.jpg.thumb.252.252.jpg，文件名是 S6775。alt 写 Si photodiode product photo。相关产品轮播列 S6967-01 和 S6775。" +
          "一级标题写 S6967。",
        "规格表感光面积 5.5 × 4.8 mm。封装 Plastic。封装类别 --。冷却 Non-cooled。反向电压最大 20 V。光谱范围 320 to 1060 nm。峰值 900 nm。光灵敏度典型 0.65 A/W。暗电流最大 5000 pA。截止频率典型 50 MHz。终端电容典型 50 pF。噪声等效功率典型 2.0×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s6967Measure +
          "光谱图是 svg，data-asset 写成 KPINB0349ED.svg。coreimg 时间戳 1635494125496。外形图 data-asset 写成 KPINA0084EF.svg。coreimg 时间戳 1635494648798。" +
          s5971Docs,
        `${indexIntro}这一行是第 100 行，newState 是 false。productExp 写 Plastic SIP (single in-line package)。产品页二级标题也是这一句。typeNameSort 写成 S06967。thumbAlt 写 Si photodiode product photo。光谱范围 320 to 1060。峰值栏索引没有单独列出，产品页写 900 nm。光灵敏度 0.65 A/W。截止频率 50 MHz。另一只放在同一页。`,
        s6967SheetLead +
          "产品页光灵敏度写成 0.65 A/W，测量条件写 λ=900 nm。产品页暗电流最大 5000 pA，对得上 5 nA。光谱图和外形图的文件名与 S6775 相同。" +
          placeS6775,
      ]),
      page("S6967-01", "2024-05", part("S6967-01"), [
        "产品页没有写发布日期。name=\"description\" 写 molded into a visible-cut plastic SIP for detecting near infrared range only.。特性第一条写成 Visible-cut，第四条写成 Large active area，不是 Large photosensitive area。二级标题与 S6967 相同。aria-label 写 Si PIN photodiode S6967-01。主图 src 写成 k_s2506-04_pp_xx.jpg.thumb.252.252.jpg，文件名是 S2506-04。alt 写 Si photodiode product photo。相关产品轮播列 S6967 和 S6775-01。" +
          "一级标题写 S6967-01。",
        "规格表感光面积 5.5 × 4.8 mm。封装 Plastic。封装类别 --。光谱范围仍写 320 to 1060 nm，和说明里的 visible-cut、near infrared range only 不一致。峰值 900 nm。光灵敏度典型 0.63 A/W。暗电流最大 5000 pA。截止频率典型 50 MHz。终端电容典型 50 pF。噪声等效功率典型 2.0×10<sup>-14</sup> W/Hz<sup>1/2</sup>。反向电压最大 20 V。" +
          s6967Measure +
          "光谱图 data-asset 仍是 KPINB0349ED.svg，coreimg 时间戳改成 1635494748976。外形图时间戳与 S6967 相同，1635494648798。" +
          s5971Docs,
        `${indexIntro}这一行是第 101 行，newState 是 false。productExp 与 S6967 相同，没有写 visible-cut。typeNameSort 写成 S06967-0001。光谱范围的值仍写成 320 to 1060。光灵敏度 0.63 A/W。下一行是第 102 行，S6968。它用 s6801_etc_kpin1046e.pdf，是别的前缀。`,
        "手册把这一只写成 visible-cut，和产品页说明一致。产品页规格表却仍写 320 to 1060 nm，没有改成截止可见光后的起点。短路电流 18 µA。" +
          placeS6775,
      ]),
    ],
  },

  {
    id: "s6968",
    date: "2022-05",
    companyId: "hamamatsu",
    category: "product",
    title: "S6968：滨松 φ14 mm 透镜塑料封装 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。两只共用这一页。手册与 S6801 相同，是 s6801_etc_kpin1046e.pdf。末页写 Information described in this material is current as of May 2022。最后一行写 Cat. No. KPIN1046E05 May 2022 DN，记为约 2022 年 5 月。索引 newState 都是 false，是第 102 行和第 103 行。",
    applications: [],
    technologies: [],
    models: [
      page("S6968", "2022-05", part("S6968"), [
        "产品页没有写发布日期。没有 name=\"description\"，也没有 og:description。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：φ14 mm lens plastic package，φ 是 U+03C6。特性六条：High-speed response、Clear type、Plastic packages with φ14 mm lens、Directivity: 35° (half angle)、Photosensitive area size: φ14 mm (lens diameter)、Effective photosensitive area: 150 mm<sup>2</sup>。° 是 U+00B0，35 和度之间没有空格。产品页没有写 High sensitivity，也没有写应用栏。下载标 468 KB/PDF。aria-label 写 Si PIN photodiode S6968。主图 src 写成 k_s6968_pp_xx.jpg.thumb.252.252.jpg，文件名和这一只相同。alt 写 Si photodiode product photo。S6801 的产品页用的是这张图。相关产品轮播按 S6801、S6801-01、S6968-01 排。" +
          "一级标题写 S6968。",
        "规格表感光面积 φ14 mm。封装 Plastic。封装类别 With lens。冷却 Non-cooled。反向电压最大 20 V。光谱范围 320 to 1060 nm。峰值 920 nm。光灵敏度典型 0.63 A/W。暗电流最大 5000 pA。截止频率典型 50 MHz。终端电容典型 50 pF。没有噪声等效功率这一行。" +
          s6801Measure +
          "光谱图是 svg，data-asset 写成 KPINB0214.svg，没有 EB。coreimg 时间戳 1739421821843。外形图 data-asset 写成 KPINA0044EC,0.svg，逗号在文件名里。coreimg 文件名写成 kpina0044ec%2C0.svg，时间戳 1635494543858。" +
          s5971Docs,
        `${indexIntro}这一行是第 102 行，newState 是 false。productExp 写 φ14 mm lens plastic package，φ 是 U+03C6。产品页二级标题也是这一句。typeNameSort 写成 S06968。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s6968_pp_xx.jpg。感光面积的值写成 φ14。光谱范围 320 to 1060。光灵敏度 0.63 A/W。截止频率 50 MHz。噪声等效功率是 --。封装类别 With lens。另一只放在同一页。`,
        s6968SheetLead +
          "产品页光灵敏度写成 0.63 A/W，测量条件写 λ=960 nm。手册这一列的条件是 λ=850 nm，特性也把 0.63 A/W 写成 λ=850 nm。产品页暗电流最大 5000 pA，对得上印在两行中间的最大 5 nA。产品页截止频率 50 MHz、终端电容 50 pF，对得上典型值。产品页没有写最小截止频率 30 MHz，也没有写最大终端电容 100 pF。产品页光谱图文件名是 KPINB0214.svg，手册图号是 KPINB0214EB。外形图号是 KPINA0044EC。" +
          placeS6801,
      ]),
      page("S6968-01", "2022-05", part("S6968-01"), [
        "产品页没有写发布日期。同样没有 name=\"description\"。特性第二条写成 Visible-cut type，不是 Clear type。其余四条封装、指向性和感光面积与 S6968 相同。二级标题相同。aria-label 写 Si PIN photodiode S6968-01。主图 src 写成 k_s6968-01_pp_xx.jpg.thumb.252.252.jpg，文件名和这一只相同。alt 写 Si photodiode product photo。S6801-01 的产品页用的是这张图。相关产品轮播按 S6801、S6801-01、S6968 排。" +
          "一级标题写 S6968-01。",
        "规格表感光面积 φ14 mm。封装 Plastic。封装类别 With lens。反向电压最大 20 V。光谱范围 700 to 1060 nm。峰值 920 nm。光灵敏度典型 0.55 A/W。暗电流最大 5000 pA。截止频率典型 50 MHz。终端电容典型 50 pF。没有噪声等效功率这一行。" +
          s6801Measure +
          "光谱图 data-asset 仍是 KPINB0214.svg，coreimg 时间戳改成 1739421847009。外形图时间戳与 S6968 相同，1635494543858。" +
          s5971Docs,
        `${indexIntro}这一行是第 103 行，newState 是 false。productExp 与 S6968 相同，没有写 visible-cut。typeNameSort 写成 S06968-0001。光谱范围的值写成 700 to 1060。光灵敏度 0.55 A/W。下一行是第 104 行，S7478。它用 s7478_kpin1034e.pdf，是别的前缀。`,
        "手册把这一只写成 visible-cut package。光谱范围 700 to 1060 nm，典型光灵敏度 0.55 A/W，对得上产品页。短路电流典型 72 µA。峰值仍是印在两行中间的 920 nm。" +
          placeS6801,
      ]),
    ],
  },

  {
    id: "s7478",
    date: "2025-11",
    companyId: "hamamatsu",
    category: "product",
    title: "S7478：滨松表面贴装塑料封装 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。两只共用这一页。手册文件名是 s7478_kpin1034e.pdf。末页写 Information described in this material is current as of November 2025。最后一行写 Cat. No. KPIN1034E07 Nov. 2025 DN，记为约 2025 年 11 月。索引 newState 都是 false，是第 104 行和第 105 行。",
    applications: [],
    technologies: [],
    models: [
      page("S7478", "2025-11", part("S7478"), [
        "产品页没有写发布日期。导语写 PIN photodiode，没有写 Si。页面标题和 og:title 在型号和竖线之间有一个空格，标题写 Si PIN photodiode。name=\"description\" 和 og:description 是同一句。Features 和连字符之间没有空格，连字符后面也没有空格。说明里的封装写成 9 × 9.6 × 1.5t mm，t 不是上标。°C 和 Storage 之间是三个普通空格。keywords 写 Si photodiodes，末尾没有空格。型号区 class 含 Type--Migration。二级标题写在 span class=\"Txt__Limit\" 里，是一行：High reliability, Large photosensitive area (5 × 5 mm), Reel packing。× 是 U+00D7。可见特性四条：Small plastic package: 9 × 9.6 × 1.5<sup>t</sup> mm、Large photosensitive area: 5 × 5 mm、Operating temperature range: -25 to +85 °C、High sensitivity: 0.72 A/W (λ=960 nm)。贮存温度那一行前面是 U+00A0，没有连字符。° 是 U+00B0。产品页没有写应用栏。下载标 399 KB/PDF。aria-label 写 Si PIN photodiode S7478。主图 src 写成 k_s7478_pp_xx.jpg.thumb.252.252.jpg。alt 写 S7478 product photo。相关产品轮播列 S7478-02DS。" +
          "一级标题写 S7478。",
        "规格表感光面积 5.0 × 5.0 mm。封装 Plastic。封装类别 Surface mount type。冷却 Non-cooled。反向电压最大 20 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.72 A/W。暗电流最大 5000 pA。截止频率典型 20 MHz。终端电容典型 40 pF。没有噪声等效功率这一行。" +
          s7478Measure +
          "光谱图是 jpeg，data-asset 写成 k_s7478_sr_xx,0.jpg，逗号在文件名里。coreimg 文件名写成 k-s7478-sr-xx%2C0.jpeg，时间戳 1635494140611。外形图 data-asset 写成 KPINA0062EA.svg。coreimg 时间戳 1635494544366。相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，表面贴装注意事项 Precautions / Surface mount type products 标 407 KB/PDF。这一页没有金属、陶瓷和塑料产品注意事项。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，技术笔记 Technical note / Si photodiodes 标 2.8 MB/PDF。",
        `${indexIntro}这一行是第 104 行，newState 是 false。productExp 写 Small package, high speed, high sensitivity. For bar code scanners, optical switches, spaial light transmission.。spaial 少了一个 t。产品页二级标题没有这句，改写成 High reliability 和 Reel packing。typeNameSort 写成 S07478。thumbAlt 写 S7478 product photo。缩略图文件名是 k_s7478_pp_xx.jpg。感光面积 5.0 × 5.0。光谱范围 320 to 1100。光灵敏度 0.72 A/W。暗电流 5000 pA。截止频率 20 MHz。终端电容 40 pF。上升时间和噪声等效功率都是 --。封装类别 Surface mount type。另一只放在同一页。`,
        s7478SheetLead +
          "产品页光灵敏度 0.72 A/W，测量条件写 λ=λp，对得上。产品页暗电流只写最大 5000 pA，对得上最大 5 nA。产品页截止频率 20 MHz、终端电容 40 pF，对得上典型值。产品页没有写最小截止频率 10 MHz，也没有写最大终端电容 60 pF。产品页外形图文件名是 KPINA0062EA.svg，手册图号是 KPINA0062EB。光谱图产品页是 jpeg，手册图号是 KPINB0190EB。" +
          placeS7478,
      ]),
      page("S7478-02DS", "2025-11", part("S7478-02DS"), [
        "产品页没有写发布日期。name=\"description\" 把型号写成 S7478-02DS，其余和 S7478 同一句。二级标题末尾改成 Stick packing，不是 Reel packing。可见特性与 S7478 相同。aria-label 写 Si PIN photodiode S7478-02DS。主图 src 仍是 k_s7478_pp_xx.jpg.thumb.252.252.jpg，文件名是 S7478。alt 写 S7478 product photo。相关产品轮播列 S7478。" +
          "一级标题写 S7478-02DS。",
        "规格表与 S7478 相同：感光面积 5.0 × 5.0 mm，封装 Plastic，封装类别 Surface mount type，光谱范围 320 to 1100 nm，峰值 960 nm，光灵敏度典型 0.72 A/W，暗电流最大 5000 pA，截止频率典型 20 MHz，终端电容典型 40 pF。" +
          s7478Measure +
          "光谱图和外形图的 data-asset、时间戳与 S7478 相同。相关文档多了金属、陶瓷和塑料产品注意事项 Precautions / Metal, Ceramic, Plastic products，标 290 KB/PDF。免责声明仍是 37 KB/PDF，表面贴装注意事项仍是 407 KB/PDF。选型指南 6.1 MB/PDF，技术笔记 2.8 MB/PDF。",
        `${indexIntro}这一行是第 105 行，newState 是 false。productExp 与 S7478 相同，没有写 stick packing。typeNameSort 写成 S07478-0002DS。thumbAlt 仍写 S7478 product photo。规格值和 S7478 相同。下一行是第 106 行，S7509。它用 s5106_etc_kpin1033e.pdf，是别的前缀。`,
        "手册把这一只写成 stick packing。电特性和 S7478 共用一列，没有单独的短路电流或暗电流。卷带数量只写在 S7478 下面。" +
          placeS7478,
      ]),
    ],
  },

  {
    id: "s7509",
    date: "2024-12",
    companyId: "hamamatsu",
    category: "product",
    title: "S7509：滨松表面贴装芯片载体 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册与 S5106 相同，是 s5106_etc_kpin1033e.pdf。末页写 Information described in this material is current as of December 2024。最后一行写 Cat. No. KPIN1033E14 Dec. 2024 DN，记为约 2024 年 12 月。索引 newState 是 false，是第 106 行。",
    applications: [],
    technologies: [],
    models: [
      page("S7509", "2024-12", part("S7509"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句，句首是两个 U+0009，再加一个普通空格。Features 前面有两个普通空格，连字符后面没有空格。型号区 class 含 Type--Migration。产品页没有二级标题。h1 class=\"Title\" 只写 S7509。二级标题那个位置是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S7509 is a Si PIN photodiode sealed in chip carrier packages suitable for surface mount using automated solder reflow techniques. This photodiode has a large photosensitive area, making it suitable for spatial light transmission where a wide field-of-view angle is required. Other applications include POS scanners, power meters and analytical instruments.。packages 是复数。可见特性写在同一个 p 里，这个 p 以 br 开头。Features 是粗体，后面是 br。五条另起一行，行首是连字符，后面是一个普通空格：Photosensitive area: 2 × 10 mm、Ceramic chip carrier package for surface mount、Suitable for solder reflow、High sensitivity、Packing。Packing 下一行是 Tray: S7509，再下一行是 Reel: S7509-10。Tray 和 Reel 前面是 U+3000。× 是 U+00D7。产品页没有写应用栏。下载标 870 KB/PDF。aria-label 写 Si PIN photodiode S7509。主图 src 写成 k_s7509_pp_xx.jpg.thumb.252.252.jpg。alt 写 Si photodiode product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S7509。",
        "规格表感光面积 10 × 2 mm，× 是 U+00D7，两边有空格。和可见特性里的 2 × 10 mm 顺序相反。封装 Ceramic。封装类别 Surface mount type。冷却 Non-cooled。反向电压最大 30 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.72 A/W。暗电流最大 5000 pA。截止频率典型 20 MHz。终端电容典型 40 pF。噪声等效功率典型 1.7×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s5106Measure +
          "光谱图是 svg，data-asset 写成 kpinb0165eb.svg，字母是小写，文件名是 S5106 那张图。目录名是 03_15_new_Product_graph_svg。coreimg 时间戳 1635494707754。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KPINA0055EC.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kpina0055ec.svg，时间戳 1635494579497。" +
          s5106Docs,
        `${indexIntro}这一行是第 106 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Chip carrier package for surface mount。产品页没有这句二级标题。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s7509_pp_xx.jpg。typeNameSort 写成 S07509。类型的值和显示都写成 --。感光面积的值写成 10 × 2，显示写成 10 × 2 mm，× 是 U+00D7。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.72 A/W。暗电流 5000 pA。上升时间的值和显示都写成 --。截止频率的值写成 20，显示写成 20 MHz。终端电容 40 pF。噪声等效功率的值写成 1.7×10<sup>-14</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 Surface mount type。冷却 Non-cooled。手册标 870 KB。索引地址 ${index}。下一行是第 107 行，S7510。它共用这份手册，是别的前缀。`,
        s7509SheetLead +
          "产品页规格表写成 10 × 2 mm，索引也写成 10 × 2。手册结构表和产品页特性都写成 2 × 10 mm。产品页暗电流只写最大 5000 pA，对得上这一行最大 5 nA，没有写典型 0.5 nA。产品页截止频率 20 MHz、终端电容 40 pF、噪声等效功率 1.7×10<sup>-14</sup> 对得上这一行。产品页光灵敏度写成 0.72 A/W，测量条件写 λ=λp。" +
          placePin,
      ]),
    ],
  },

  {
    id: "s7510",
    date: "2024-12",
    companyId: "hamamatsu",
    category: "product",
    title: "S7510：滨松表面贴装芯片载体 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册与 S5106 相同，是 s5106_etc_kpin1033e.pdf。末页写 Information described in this material is current as of December 2024。最后一行写 Cat. No. KPIN1033E14 Dec. 2024 DN，记为约 2024 年 12 月。索引 newState 是 false，是第 107 行。",
    applications: [],
    technologies: [],
    models: [
      page("S7510", "2024-12", part("S7510"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句，句首是一个普通空格，U+0020。Features 前面有两个普通空格，连字符后面没有空格。型号区 class 含 Type--Migration。产品页没有二级标题。h1 class=\"Title\" 只写 S7510。二级标题那个位置是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S7510 is a Si PIN photodiode sealed in chip carrier packages suitable for surface mount using automated solder reflow techniques. This photodiode has a large photosensitive area, making it suitable for spatial light transmission where a wide field-of-view angle is required. Other applications include POS scanners, power meters and analytical instruments.。packages 是复数。可见特性写在同一个 p 里，这个 p 以 br 开头。Features 是粗体，后面是 br。五条另起一行，行首是连字符，后面是一个普通空格：Photosensitive area: 6 × 11 mm、Ceramic chip carrier package for surface mount、Suitable for solder reflow、High sensitivity、Packing。Packing 下一行是 Tray: S7510，再下一行是 Reel: S7510-10。Tray 和 Reel 前面是 U+3000。× 是 U+00D7。产品页没有写应用栏。下载标 870 KB/PDF。aria-label 写 Si PIN photodiode S7510。主图 src 写成 k_s7510_pp_xx.jpg.thumb.252.252.jpg。alt 写 Si photodiode product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S7510。",
        "规格表感光面积 11 × 6 mm，× 是 U+00D7，两边有空格。和可见特性里的 6 × 11 mm 顺序相反。封装 Ceramic。封装类别 Surface mount type。冷却 Non-cooled。反向电压最大 30 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.72 A/W。暗电流最大 10000 pA。截止频率典型 15 MHz。终端电容典型 80 pF。噪声等效功率典型 2.5×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s5106Measure +
          "光谱图是 svg，data-asset 写成 kpinb0165eb.svg，字母是小写，文件名是 S5106 那张图。目录名是 03_15_new_Product_graph_svg。coreimg 时间戳 1635494707754。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KPINA0056EC.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kpina0056ec.svg，时间戳 1635494579840。" +
          s5106Docs,
        `${indexIntro}这一行是第 107 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Chip carrier package for surface mount。产品页没有这句二级标题。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s7510_pp_xx.jpg。typeNameSort 写成 S07510。类型的值和显示都写成 --。感光面积的值写成 11 × 6，显示写成 11 × 6 mm，× 是 U+00D7。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.72 A/W。暗电流 10000 pA。上升时间的值和显示都写成 --。截止频率的值写成 15，显示写成 15 MHz。终端电容 80 pF。噪声等效功率的值写成 2.5×10<sup>-14</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic，封装类别 Surface mount type。冷却 Non-cooled。手册标 870 KB。索引地址 ${index}。下一行是第 108 行，S8193。它用 s8193_kspd1042e.pdf，是别的前缀。`,
        s7510SheetLead +
          "产品页规格表写成 11 × 6 mm，索引也写成 11 × 6。手册结构表和产品页特性都写成 6 × 11 mm。产品页暗电流只写最大 10000 pA，对得上这一行最大 10 nA，没有写典型 1.0 nA。产品页截止频率 15 MHz、终端电容 80 pF、噪声等效功率 2.5×10<sup>-14</sup> 对得上这一行。产品页光灵敏度写成 0.72 A/W，测量条件写 λ=λp。" +
          placePin,
      ]),
    ],
  },

  {
    id: "s8193",
    date: "2016-09",
    companyId: "hamamatsu",
    category: "product",
    title: "S8193：滨松带陶瓷闪烁体的 X 射线监测光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s8193_kspd1042e.pdf。末页写 Information described in this material is current as of September 2016。最后一行写 Cat. No. KSPD1042E03 Sep. 2016 DN，记为约 2016 年 9 月。索引 newState 是 false，是第 108 行。",
    applications: [],
    technologies: [],
    models: [
      page("S8193", "2016-09", part("S8193"), [
        "产品页没有写发布日期。导语写 Si photodiode，没有写 PIN。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes,Si photodiodes，逗号后面没有空格，同一句写了两遍，末尾没有空格。name=\"description\" 和 og:description 是同一句，句首就是 Features-，连字符后面没有空格。余辉那一句在说明里被截成 Less afterglow than CsI: -Unlike CsI, has no deliquescence，百分数没有留下。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Detector for X-ray monitors。二级标题下面是一个只含不换行空格的 p，U+00A0。没有正文段。可见特性四条写在同一个 p 里，Features 是粗体，后面是 br。每条另起一行，行首是连字符，后面是一个普通空格：High sensitivity, high reliability photodiode with ceramic scintillator、High X-ray sensitivity: 1.8 times that of CWO、Less afterglow than CsI: <0.1 %/3 ms, <0.01 %/30 ms、Unlike CsI, has no deliquescence。% 前面有一个普通空格。< 是页面写成 &lt;。产品页没有写应用栏。下载标 492 KB/PDF。aria-label 写 Si photodiode S8193。主图 src 写成 k_s8193_pp_xx.jpg.thumb.252.252.jpg。alt 写 Si photodiode product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S8193。",
        "规格表感光面积 5.8 × 5.8 mm，× 是 U+00D7，两边有空格。封装 Ceramic。封装类别 With scintillator。冷却 Non-cooled。反向电压最大 5 V。暗电流最大 50 pA。终端电容典型 950 pF。没有光谱范围、峰值、光灵敏度、上升时间、截止频率、噪声等效功率，也没有测量条件这一行。表头 Package category 的 c 是小写。" +
          "外形图是 svg，data-asset 写成 KSPDA0129EB.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kspda0129eb.svg，时间戳 1635494545142。产品页没有光谱图。相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，金属、陶瓷和塑料产品注意事项 Precautions / Metal, Ceramic, Plastic products 标 290 KB/PDF。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF。技术笔记写成 Technical note / X-ray detectors，标 2.4 MB/PDF。",
        `${indexIntro}这一行是第 108 行，newState 是 false。productName 写 Si photodiode。productExp 写 Detector for X-ray monitors。产品页二级标题也是这一句。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s8193_pp_xx.jpg。typeNameSort 写成 S08193。类型的值写成 For X-ray detection。感光面积的值写成 5.8 × 5.8，显示写成 5.8 × 5.8 mm，× 是 U+00D7。光谱范围、光灵敏度、上升时间、截止频率和噪声等效功率的值和显示都写成 --。暗电流 50 pA。终端电容 950 pF。封装 Ceramic，封装类别 With scintillator。冷却 Non-cooled。手册标 492 KB。索引地址 ${index}。下一行是第 109 行，S8385。它用 s8385_etc_kpin1064e.pdf，是别的前缀。`,
        s8193SheetLead +
          "产品页暗电流只写最大 50 pA，对得上最大 50 pA，没有写典型 2 pA，也没有写 VR=10 mV。产品页终端电容 950 pF，对得上典型值。产品页没有写光谱范围 190 to 1000 nm、峰值 720 nm，也没有写两档光灵敏度。余辉在产品页可见特性里 % 前面有空格，手册没有空格。产品页外形图文件名是 KSPDA0129EB.svg，手册图号是 KSPDB0129EB。" +
          placeS8193,
      ]),
    ],
  },

  {
    id: "s8385",
    date: "2019-04",
    companyId: "hamamatsu",
    category: "product",
    title: "S8385：滨松微型塑料单列直插 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s8385_etc_kpin1064e.pdf。末页写 Information described in this material is current as of April 2019。最后一行写 Cat. No. KPIN1064E07 Apr. 2019 DN，记为约 2019 年 4 月。索引 newState 是 false，是第 109 行。",
    applications: [],
    technologies: [],
    models: [
      page("S8385", "2019-04", part("S8385"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句，句首没有空格。types). 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。说明里的封装写成 1.8t mm，t 不是上标。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：SIP plastic package。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S8385 is a large area Si PIN photodiode molded into a miniature plastic SIP package (75% smaller in cubic volume than conventional types).。可见特性五条写在下一个 p 里，这个 p 以 br 开头。Features 是粗体，后面是 br。每条另起一行，行首是连字符，后面是一个普通空格：Small plastic package: 4 × 4.8 × 1.8<sup>t</sup> mm、2-pin SIP lead type (lead length: 4.9 mm)、High sensitivity, high speed response、For visible to infrared range (λ=320 to 1100 nm)、Photosensitive area: 2 × 2 mm。speed 前面没有连字符。t 是上标。× 是 U+00D7。产品页没有写应用栏。下载标 514 KB/PDF。aria-label 写 Si PIN photodiode S8385。主图 src 写成 k_s8385_pp_xx.jpg.thumb.252.252.jpg。alt 写 S8385 product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S8385。",
        "规格表感光面积 2.0 × 2.0 mm，× 是 U+00D7，两边有空格。封装 Plastic。封装类别 --。冷却 Non-cooled。反向电压最大 20 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.48 A/W。暗电流最大 1000 pA。截止频率典型 25 MHz。终端电容典型 12 pF。噪声等效功率典型 1.0×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s8385Measure +
          "光谱图是 svg，data-asset 写成 KPINB0271EB.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kpinb0271eb.svg，时间戳 1635494722482。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KPINA0090EB.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kpina0090eb.svg，时间戳 1635494545405。" +
          s4797Docs,
        `${indexIntro}这一行是第 109 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 SIP plastic package。产品页二级标题也是这一句。thumbAlt 写 S8385 product photo。缩略图文件名是 k_s8385_pp_xx.jpg。typeNameSort 写成 S08385。类型的值和显示都写成 --。感光面积的值写成 2.0 × 2.0，显示写成 2.0 × 2.0 mm，× 是 U+00D7。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.48 A/W。暗电流 1000 pA。上升时间的值和显示都写成 --。截止频率的值写成 25，显示写成 25 MHz。终端电容 12 pF。噪声等效功率的值写成 1.0×10<sup>-14</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Plastic，封装类别 --。冷却 Non-cooled。手册标 514 KB。索引地址 ${index}。下一行是第 110 行，S8552。它用 s8552_s8553_kspd1050e.pdf，是别的前缀。`,
        s8385SheetLead +
          "产品页光灵敏度写成 0.48 A/W，测量条件写 λ=780 nm，对得上 780 nm 这一列。手册 λp 那一列是 0.56 A/W，产品页没有写。产品页暗电流只写最大 1000 pA，对得上最大 1.0 nA，没有写典型 0.1 nA。产品页截止频率 25 MHz、终端电容 12 pF、噪声等效功率 1.0×10<sup>-14</sup> 对得上。产品页感光面积写成 2.0 × 2.0 mm，特性写成 2 × 2 mm，手册也写成 2 × 2 mm。" +
          placeS8385,
      ]),
    ],
  },

  {
    id: "s8552",
    date: "2023-06",
    companyId: "hamamatsu",
    category: "product",
    title: "S8552：滨松真空紫外监测光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s8552_s8553_kspd1050e.pdf。末页写 Information described in this material is current as of June, 2023。最后一行写 Cat. No. KSPD1050E04 Jun. 2023 DN，记为约 2023 年 6 月。索引 newState 是 false，是第 110 行。",
    applications: [],
    technologies: [],
    models: [
      page("S8552", "2023-06", part("S8552"), [
        "产品页没有写发布日期。导语写 Si photodiode，没有写 PIN。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。没有 name=\"description\"。og:description 是空标签，没有 content。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Vacuum UV (VUV) monitoring photodiodes。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 S8552 have sensitivity in the vacuum UV region. It is specially suitable for excimer laser (ArF: 193 nm, KrF: 248 nm) monitoring.。have 用了复数动词。specially 不是 especially。下一句用 br 接上：Its design optimized for use in the VUV region provides improved stability in sensitivity for VUV light irradiation compared to previous products.。可见特性三条写在下一个 p 里。Features 是粗体，后面是 br。每条另起一行，行首是连字符，后面是一个普通空格：Improved reliability for excimer lasers (ArF: 193 nm, KrF: 248 nm)、Large photosensitive area: 10 × 10 mm、Windowless package: 16.5 × 15.0 mm ceramic package。× 是 U+00D7。产品页没有写应用栏。下载标 405 KB/PDF。aria-label 写 Si photodiode S8552。主图 src 写成 k_s8552_pp_xx.jpg.thumb.252.252.jpg。alt 写 S8552 product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S8552。",
        "规格表感光面积 10 × 10 mm，× 是 U+00D7，两边有空格。封装 Ceramic。封装类别 Unsealed。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1000 nm。光灵敏度典型 0.06 A/W。暗电流最大 1000 pA。上升时间典型 9 μs，μ 是 U+03BC。终端电容典型 4000 pF。没有峰值，没有截止频率，也没有噪声等效功率。" +
          s8552Measure +
          "曲线标题写 Variation in sensitivity due to VUV exposure。图是 svg，data-asset 写成 KSPDB0359EA.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kspdb0359ea.svg，时间戳 1635494719562。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KSPDA0144.svg，没有字母后缀。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kspda0144.svg，时间戳 1739422158378。未封装提示写 The chip of this product is not sealed and is exposed.。引号写成 “Precautions / Unsealed products”，“ 是 U+201C。提示段末尾多写了一个 </p>。这份注意事项标 373 KB/PDF，相关文档里又出现一次。免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，金属、陶瓷和塑料产品注意事项 Precautions / Metal, Ceramic, Plastic products 标 290 KB/PDF。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF，技术笔记 Technical note / Si photodiodes 标 2.8 MB/PDF。",
        `${indexIntro}这一行是第 110 行，newState 是 false。productName 写 Si photodiode。productExp 写 Vacuum UV (VUV) monitoring photodiodes。产品页二级标题也是这一句。thumbAlt 写 S8552 product photo。缩略图文件名是 k_s8552_pp_xx.jpg。typeNameSort 写成 S08552。类型的值写成 For VUV detection。感光面积的值写成 10 × 10，显示写成 10 × 10 mm，× 是 U+00D7。光谱范围的值写成 190 to 1000，显示才补上 nm。光灵敏度 0.06 A/W。暗电流 1000 pA。上升时间的值写成 9，显示写成 9 μs，μ 是 U+03BC。截止频率的值和显示都写成 --。终端电容 4000 pF。噪声等效功率的值和显示都写成 --。封装 Ceramic，封装类别 Unsealed。冷却 Non-cooled。手册标 405 KB。索引地址 ${index}。下一行是第 111 行，S8553。它共用这份手册，是别的前缀。`,
        s8552SheetLead +
          "产品页光灵敏度写成 0.06 A/W，对得上典型 60 mA/W。产品页没有写最小 45 mA/W。产品页暗电流只写最大 1000 pA，对得上最大 1.0 nA，没有写典型 0.05 nA，也没有写 VR=10 mV。产品页上升时间 9 μs，μ 是 U+03BC。手册单位是 µs，µ 是 U+00B5。产品页终端电容 4000 pF，对得上典型 4.0 nF。产品页曲线文件名是 KSPDB0359EA.svg，和真空紫外照射图号相同。手册光谱响应图号是 KSPDB0357EA，产品页没有放这张。外形图产品页文件名是 KSPDA0144.svg，没有 EA。手册这一只的图号是 KSPDA0143EA。" +
          placeS8552,
      ]),
    ],
  },

  {
    id: "s8553",
    date: "2023-06",
    companyId: "hamamatsu",
    category: "product",
    title: "S8553：滨松真空紫外监测光电二极管",
    summary:
      "产品页没有写发布日期。手册与 S8552 相同，是 s8552_s8553_kspd1050e.pdf。末页写 Information described in this material is current as of June, 2023。最后一行写 Cat. No. KSPD1050E04 Jun. 2023 DN，记为约 2023 年 6 月。索引 newState 是 false，是第 111 行。",
    applications: [],
    technologies: [],
    models: [
      page("S8553", "2023-06", part("S8553"), [
        "产品页没有写发布日期。导语写 Si photodiode，没有写 PIN。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。types. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。说明写 The S8553 is a VUV (Vacuum UV) photodiode suitable for detection of ArF excimer lasers (λ=193 nm). Designed to provide optimal performance in the VUV range, this photodiode offers more stable sensitivity even after long exposure to VUV radiation compared with conventional types.。说明里的第一条特性写成 Reliable detection improves of ArF excimer laser (λ=193 nm)，没有写 KrF。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Vacuum UV (VUV) monitoring photodiodes。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 S8553 have sensitivity in the vacuum UV region. It is specially suitable for excimer laser (ArF: 193 nm, KrF: 248 nm) monitoring.。have 用了复数动词。下一句用 br 接上，和 S8552 同一句。可见特性三条：Improved reliability for excimer lasers (ArF: 193 nm, KrF: 248 nm)、Large photosensitive area: 18 × 18 mm、Windowless package: 25.5 × 25.5 mm ceramic package。行首是连字符，后面是一个普通空格。× 是 U+00D7。可见特性和说明里的第一条对不上。产品页没有写应用栏。下载标 405 KB/PDF。aria-label 写 Si photodiode S8553。主图 src 写成 k_s8553_pp_xx.jpg.thumb.252.252.jpg。alt 写 S8553 product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S8553。",
        "规格表感光面积 18 × 18 mm，× 是 U+00D7，两边有空格。封装 Ceramic。封装类别 Unsealed。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1000 nm。光灵敏度典型 0.06 A/W。暗电流最大 5000 pA。上升时间典型 18 μs，μ 是 U+03BC。终端电容典型 8000 pF。没有峰值，没有截止频率，也没有噪声等效功率。" +
          s8552Measure +
          "曲线标题写 Variation in sensitivity due to VUV exposure。data-asset 写成 KSPDB0359EA.svg。coreimg 时间戳 1635494719562，和 S8552 相同。外形图标题写 Dimensional outline (unit: mm)。data-asset 写成 KSPDA0144EA.svg。coreimg 文件名写成小写 kspda0144ea.svg，时间戳 1635494545655。未封装提示和相关文档与 S8552 相同：未封装注意事项出现两次，都标 373 KB/PDF。免责声明 37 KB/PDF，金属、陶瓷和塑料产品注意事项 290 KB/PDF。选型指南 6.1 MB/PDF，技术笔记 2.8 MB/PDF。",
        `${indexIntro}这一行是第 111 行，newState 是 false。productName 写 Si photodiode。productExp 写 Vacuum UV (VUV) monitoring photodiodes。产品页二级标题也是这一句。thumbAlt 写 S8553 product photo。缩略图文件名是 k_s8553_pp_xx.jpg。typeNameSort 写成 S08553。类型的值写成 For VUV detection。感光面积的值写成 18 × 18，显示写成 18 × 18 mm，× 是 U+00D7。光谱范围的值写成 190 to 1000，显示才补上 nm。光灵敏度 0.06 A/W。暗电流 5000 pA。上升时间的值写成 18，显示写成 18 μs，μ 是 U+03BC。截止频率的值和显示都写成 --。终端电容 8000 pF。噪声等效功率的值和显示都写成 --。封装 Ceramic，封装类别 Unsealed。冷却 Non-cooled。手册标 405 KB。索引地址 ${index}。下一行是第 112 行，S8559。它用 s8559_kspd1051e.pdf，是别的前缀。`,
        s8553SheetLead +
          "产品页光灵敏度写成 0.06 A/W，对得上典型 60 mA/W。产品页没有写最小 45 mA/W。产品页暗电流只写最大 5000 pA，对得上最大 5.0 nA，没有写典型 0.1 nA。产品页上升时间 18 μs，手册单位是 µs，µ 是 U+00B5。产品页终端电容 8000 pF，对得上典型 8.0 nF。外形图产品页文件名是 KSPDA0144EA.svg，和手册右图图号相同。" +
          placeS8552,
      ]),
    ],
  },

  {
    id: "s8559",
    date: "2026-10",
    companyId: "hamamatsu",
    category: "product",
    title: "S8559：滨松带 CsI 闪烁体的 X 射线监测光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s8559_kspd1051e.pdf。末页写 Information described in this material is current as of October 2026。最后一行写 Cat. No. KSPD1051E06 Oct. 2026 DN，记为约 2026 年 10 月。索引 newState 是 false，是第 112 行。",
    applications: [],
    technologies: [],
    models: [
      page("S8559", "2026-10", part("S8559"), [
        "产品页没有写发布日期。导语写 Si photodiode，没有写 PIN。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes,Si photodiodes，逗号后面没有空格，同一句写了两遍，末尾没有空格。name=\"description\" 和 og:description 是同一句，句首就是 Features-，连字符后面没有空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Detector for X-ray monitor，monitor 是单数。二级标题下面是一个只含不换行空格的 p，U+00A0。没有正文段。可见特性两条写在同一个 p 里，Features 是粗体，后面是 br。每条另起一行，行首是连字符，后面是一个普通空格：Si photodiode coupled to low cost CsI scintillator、Ideal for detection of X-ray energy below 100 keV。产品页没有写应用栏。下载标 316 KB/PDF。aria-label 写 Si photodiode S8559。主图 src 写成 k_s8559_pp_xx.jpg.thumb.252.252.jpg。alt 写 S8559 product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S8559。",
        "规格表感光面积 5.8 × 5.8 mm，× 是 U+00D7，两边有空格。封装 Ceramic。封装类别 With scintillator。冷却 Non-cooled。反向电压最大 5 V。暗电流最大 50 pA。终端电容典型 950 pF。没有光谱范围、峰值、光灵敏度、上升时间、截止频率、噪声等效功率，也没有测量条件这一行。表头 Package category 的 c 是小写。" +
          "外形图是 jpeg，data-asset 写成 k_s8559_do_xx.jpg。目录名是 03_03_Dimensional Outline，Dimensional 和 Outline 之间有一个空格，Outline 的 O 是大写。coreimg 文件名写成 k-s8559-do-xx.jpeg，下划线换成连字符，时间戳 1793246852982。产品页没有光谱图。相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，金属、陶瓷和塑料产品注意事项 Precautions / Metal, Ceramic, Plastic products 标 290 KB/PDF。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF。技术笔记写成 Technical note / X-ray detectors，标 2.4 MB/PDF。",
        `${indexIntro}这一行是第 112 行，newState 是 false。productName 写 Si photodiode。productExp 写 Detector for X-ray monitor，monitor 是单数。产品页二级标题也是这一句。thumbAlt 写 S8559 product photo。缩略图文件名是 k_s8559_pp_xx.jpg。typeNameSort 写成 S08559。类型的值写成 For X-ray detection。感光面积的值写成 5.8 × 5.8，显示写成 5.8 × 5.8 mm，× 是 U+00D7。光谱范围、光灵敏度、上升时间、截止频率和噪声等效功率的值和显示都写成 --。暗电流 50 pA。终端电容 950 pF。封装 Ceramic，封装类别 With scintillator。冷却 Non-cooled。手册标 316 KB。索引地址 ${index}。下一行是第 113 行，S8650。它用 s8650_kpin1061e.pdf，是别的前缀。`,
        s8559SheetLead +
          "产品页暗电流只写最大 50 pA，对得上最大 50 pA，没有写典型 2 pA，也没有写 VR=10 mV。产品页终端电容 950 pF，对得上典型值。产品页没有写光谱范围 190 to 1000 nm、峰值 720 nm，也没有写 λ=500 nm 的 0.26 A/W。手册相关信息写 Technical note / Si photodiodes。产品页技术笔记写成 X-ray detectors。外形图产品页是 jpeg，手册图号是 KSPDA0145EC。" +
          placeS8559,
      ]),
    ],
  },

  {
    id: "s8650",
    date: "2012-04",
    companyId: "hamamatsu",
    category: "product",
    title: "S8650：滨松可粘接闪烁体的平坦窗口 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s8650_kpin1061e.pdf。末页写 Information described in this material is current as of April, 2012。最后一行写 Cat. No. KPIN1061E04 Apr. 2012 DN，记为约 2012 年 4 月。索引 newState 是 false，是第 113 行。",
    applications: [],
    technologies: [],
    models: [
      page("S8650", "2012-04", part("S8650"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes,Si photodiodes，逗号后面没有空格，同一句写了两遍，末尾没有空格。name=\"description\" 和 og:description 是同一句。between. 和 We 接上，中间没有空格。order 和 with 接上，写成 orderwith。us. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面有一个空格。scintillator 和 Flatness 接上，中间没有空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Flat surface ideal for bonding to scintillator。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S8650 Si PIN photodiode has an epoxy coating window processed to have a flat surface (flatness: ±5 μm). When bonded to a scintillator, the flat surface allows highly tight coupling to the scintillator so bubbles are unlikely to penetrate in between. We also accept special orders for machining flat surfaces on other ceramic package products. Feel free to place an order with us.。± 是 U+00B1，μ 是 U+03BC。正文里 between. 和 We 之间有空格，order 和 with 之间也有空格。可见特性写在下一个 p 里，这个 p 以 br 开头。Features 是粗体，后面是 br。第一条另起一行，行首是连字符，后面是一个普通空格：Flat epoxy coating surface ideal for bonding to scintillator。下一行写 Flatness: ±5 μm，行首没有连字符。再下一行是 Photosensitive area: 10 × 10 mm，行首是连字符。× 是 U+00D7。产品页没有写应用栏。下载标 351 KB/PDF。aria-label 写 Si PIN photodiode S8650。主图 src 写成 k_s8650_pp_xx.jpg.thumb.252.252.jpg。alt 写 S8650 product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S8650。",
        "规格表感光面积 10 × 10 mm，× 是 U+00D7，两边有空格。封装 Ceramic。封装类别 For X-ray detection。冷却 Non-cooled。反向电压最大 100 V。光谱范围 340 to 1100 nm。峰值 960 nm。光灵敏度典型 0.66 A/W。暗电流最大 6000 pA。截止频率典型 40 MHz。终端电容典型 40 pF。噪声等效功率典型 3.8×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s8650Measure +
          "光谱图是 jpeg，data-asset 写成 k_s8650_sr_xx,0.jpg，逗号在文件名里。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成 k-s8650-sr-xx%2C0.jpeg，下划线换成连字符，时间戳 1635494128927。外形图标题写 Dimensional outline (unit: mm)，outline 是单数。data-asset 写成 KPINA0088EB.svg。目录名是 03_14_new_Product_Dimensional outline_svg，Dimensional 和 outline 之间有一个空格。coreimg 文件名写成小写 kpina0088eb.svg，时间戳 1635494580103。相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，金属、陶瓷和塑料产品注意事项 Precautions / Metal, Ceramic, Plastic products 标 290 KB/PDF。选型指南 Selection guide / Si photodiodes 标 6.1 MB/PDF。技术笔记写成 Technical note / X-ray detectors，标 2.4 MB/PDF。",
        `${indexIntro}这一行是第 113 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Flat surface ideal for bonding to scintillator。产品页二级标题也是这一句。thumbAlt 写 S8650 product photo。缩略图文件名是 k_s8650_pp_xx.jpg。typeNameSort 写成 S08650。类型的值写成 For X-ray detection。感光面积的值写成 10 × 10，显示写成 10 × 10 mm，× 是 U+00D7。光谱范围的值写成 340 to 1100，显示才补上 nm。光灵敏度 0.66 A/W。暗电流 6000 pA。上升时间的值和显示都写成 --。截止频率的值写成 40，显示写成 40 MHz。终端电容 40 pF。噪声等效功率的值写成 3.8×10<sup>-14</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic。封装类别的值和显示都写成 --。产品页规格表却写成 For X-ray detection。冷却 Non-cooled。手册标 351 KB。索引地址 ${index}。下一行是第 114 行，S8729。它用 s8385_etc_kpin1064e.pdf，是别的前缀。同一前缀还有第 115 行 S8729-04 和第 116 行 S8729-10。`,
        s8650SheetLead +
          "产品页光灵敏度写成 0.66 A/W，测量条件写 λ=λp，对得上。产品页没有写 BGO 的 0.30 A/W，也没有写 CsI (Tl) 的 0.37 A/W。产品页暗电流只写最大 6000 pA，对得上最大 6 nA，没有写典型 2 nA。产品页截止频率 40 MHz、终端电容 40 pF、噪声等效功率 3.8×10<sup>-14</sup> 对得上。产品页反向电压最大 100 V，对得上 VR Max. 100 V。外形图产品页文件名是 KPINA0088EB.svg，和手册图号相同。" +
          placeS8650,
      ]),
    ],
  },

  {
    id: "s8729",
    date: "2019-04",
    companyId: "hamamatsu",
    category: "product",
    title: "S8729：滨松微型塑料单列直插 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。三只共用这一页。手册与 S8385 相同，是 s8385_etc_kpin1064e.pdf。末页写 Information described in this material is current as of April 2019。最后一行写 Cat. No. KPIN1064E07 Apr. 2019 DN，记为约 2019 年 4 月。索引 newState 都是 false，是第 114 行到第 116 行。",
    applications: [],
    technologies: [],
    models: [
      page("S8729", "2019-04", part("S8729"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。types). 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。说明里的封装写成 1.8t mm，t 不是上标。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：SIP plastic package。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S8729 is a large area Si PIN photodiode molded into a miniature plastic SIP package (75% smaller in cubic volume than conventional types).。可见特性五条，行首是连字符，后面是一个普通空格：Small plastic package: 4 × 4.8 × 1.8<sup>t</sup> mm、2-pin SIP lead type (lead length: 4.9 mm)、High sensitivity, high speed response、For visible to infrared range (λ=320 to 1100 nm)、Photosensitive area: 2 × 3.3 mm。speed 前面没有连字符。t 是上标。× 是 U+00D7。产品页没有写应用栏。下载标 514 KB/PDF。aria-label 写 Si PIN photodiode S8729。主图 src 写成 k_s8729_pp_xx.jpg.thumb.252.252.jpg，没有 alt。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S8729。",
        "规格表感光面积 2.0 × 3.3 mm。封装 Plastic。封装类别 --。冷却 Non-cooled。反向电压最大 20 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.55 A/W。暗电流最大 2000 pA。截止频率典型 25 MHz。终端电容典型 16 pF。噪声等效功率典型 1.1×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s8385Measure +
          "光谱图是 jpeg，data-asset 写成 k_s8385_sr_xx,0.jpg，文件名是 S8385，逗号在文件名里。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 时间戳 1635494127665。外形图 data-asset 写成 KPINA0090EB.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 时间戳 1635494545405。" +
          s4797Docs,
        `${indexIntro}这一行是第 114 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 SIP plastic package。产品页二级标题也是这一句。thumbAlt 是空的。缩略图文件名是 k_s8729_pp_xx.jpg。typeNameSort 写成 S08729。类型的值和显示都写成 --。感光面积的值写成 2.0 × 3.3。光谱范围 320 to 1100。光灵敏度 0.55 A/W。暗电流 2000 pA。上升时间是 --。截止频率 25 MHz。终端电容 16 pF。噪声等效功率 1.1×10<sup>-14</sup>。封装 Plastic，封装类别 --。冷却 Non-cooled。手册标 514 KB。另外两只放在同一页。`,
        s8729SheetLead +
          "产品页光灵敏度写成 0.55 A/W，测量条件写 λ=780 nm，对得上 780 nm 这一列。手册 λp 那一列是 0.7 A/W，产品页没有写。产品页暗电流最大 2000 pA、终端电容 16 pF，手册这两格只印在 S8729-04 那一行。" +
          placeS8385,
      ]),
      page("S8729-04", "2019-04", part("S8729-04"), [
        "产品页没有写发布日期。说明和可见特性把光谱写成 For infrared (λ=760 to 1100 nm)。其余封装尺寸、引脚和体积句子与 S8729 相同。aria-label 写 Si PIN photodiode S8729-04。主图 src 写成 k_s8729-04_pp_xx.jpg.thumb.252.252.jpg。alt 写 S8729-04 product photo。" +
          "一级标题写 S8729-04。",
        "规格表感光面积 2.0 × 3.3 mm。光谱范围 760 to 1100 nm。峰值 960 nm。光灵敏度典型 0.68 A/W。暗电流最大 2000 pA。截止频率典型 25 MHz。终端电容典型 16 pF。噪声等效功率典型 1.2×10<sup>-14</sup> W/Hz<sup>1/2</sup>。封装 Plastic。封装类别 --。反向电压最大 20 V。" +
          s8385Measure +
          "光谱图和外形图的 data-asset、时间戳与 S8729 相同，仍是 S8385 的光谱 jpeg 和 KPINA0090EB.svg。" +
          s4797Docs,
        `${indexIntro}这一行是第 115 行，newState 是 false。productExp 与 S8729 相同。thumbAlt 写 S8729-04 product photo。typeNameSort 写成 S08729-0004。光谱范围的值写成 760 to 1100。光灵敏度 0.68 A/W。暗电流 2000 pA。噪声等效功率 1.2×10<sup>-14</sup>。`,
        "手册这一行 660 nm 和 780 nm 是短横，λp 是 0.68 A/W。产品页光灵敏度写成 0.68 A/W，测量条件仍写 λ=780 nm。产品页暗电流最大 2000 pA，对得上这一行最大 2.0 nA。终端电容 16 pF 对得上这一行。" +
          placeS8385,
      ]),
      page("S8729-10", "2019-04", part("S8729-10"), [
        "产品页没有写发布日期。正文多一句：It is a lead forming type that saves space when mounted on a PC board.。可见特性六条，第五条写成 Lead forming type，第六条写成 Active area: 2 × 3.3 mm，不是 Photosensitive area。aria-label 写 Si PIN photodiode S8729-10。主图 src 写成 k_s8729-10_pp_xx.jpg.thumb.252.252.jpg。alt 写 S8729-10 product photo。" +
          "一级标题写 S8729-10。",
        "规格表与 S8729 相同：感光面积 2.0 × 3.3 mm，光谱范围 320 to 1100 nm，峰值 960 nm，光灵敏度典型 0.55 A/W，暗电流最大 2000 pA，截止频率典型 25 MHz，终端电容典型 16 pF，噪声等效功率典型 1.1×10<sup>-14</sup> W/Hz<sup>1/2</sup>。" +
          s8385Measure +
          "光谱图是 svg，data-asset 写成 KPINB0271EB.svg。目录名是 03_15_new_Product_graph_svg。coreimg 时间戳 1635494722482。外形图 data-asset 写成 KPINA0091EC.svg。coreimg 时间戳 1635494546165。" +
          s4797Docs,
        `${indexIntro}这一行是第 116 行，newState 是 false。productExp 与 S8729 相同，没有写 lead forming。thumbAlt 写 S8729-10 product photo。typeNameSort 写成 S08729-0010。规格值和 S8729 相同。下一行是第 117 行，S8745-01。它用 s8745-01_etc_kspd1065e.pdf，是别的前缀。`,
        "手册把这一只写成 lead forming type。电特性和 S8729 同一行数字。外形图号是 KPINA0091EC，产品页文件名也是 KPINA0091EC.svg。" +
          placeS8385,
      ]),
    ],
  },

  {
    id: "s8745",
    date: "2022-05",
    companyId: "hamamatsu",
    category: "product",
    title: "S8745：滨松带前置放大器的硅光电二极管",
    summary:
      "产品页没有写发布日期。两只共用这一页。手册文件名是 s8745-01_etc_kspd1065e.pdf。末页写 Information described in this material is current as of May 2022。最后一行写 Cat. No. KSPD1065E05 May 2022 DN，记为约 2022 年 5 月。索引 newState 都是 false，是第 117 行和第 118 行。",
    applications: [],
    technologies: [],
    models: [
      page("S8745-01", "2022-05", part("S8745-01"), [
        "产品页没有写发布日期。导语写 Si photodiode with preamp。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。noise. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。正文写 highly resistant。说明和可见特性都写成 Highly resistance。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Photodiode and preamp integrated with feedback resistance and capacitance。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 This is a low-noise sensor consisting of Si photodiode, op amp, feedback resistance and capacitance, all integrated into a small package. By simply connecting to a power supply, it can be used in low-light-level measurement such as analytical equipment and measurement equipment. The photosensitive area of the photodiode is internally connected to the GND terminal making it highly resistant to EMC noise.。可见特性六条，行首是连字符，后面是一个普通空格：Use low power consumption FET input operational amplifier、Built-in Rf=1 GΩ and Cf=5 pF、Variable gain with an externally connected resistor、Low noise, low NEP、Package with shielding effect、Highly resistance to EMC noise。Ω 是 U+03A9。产品页没有写应用栏。下载标 459 KB/PDF。aria-label 写 Si photodiode with preamp S8745-01。主图 src 写成 k_s8745-01_-06_pp_xx.jpg.thumb.252.252.jpg。alt 写 S8745 product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S8745-01。",
        "规格表感光面积 2.4 × 2.4 mm，× 是 U+00D7，两边有空格。封装 Metal。封装类别 TO-5。冷却 Non-cooled。反向电压最大 20 V。光谱范围 190 to 1100 nm。峰值 960 nm。噪声等效功率典型 11.0×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。没有光灵敏度、暗电流、上升时间和截止频率这些行。" +
          s8745Measure +
          "光谱图是 svg，data-asset 写成 kspdb0232eb.svg，字母是小写。目录名是 03_15_new_Product_graph_svg。coreimg 时间戳 1635494707235。外形图 data-asset 写成 kspda0158eb.svg，字母是小写。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 时间戳 1635494580391。" +
          s4797Docs,
        `${indexIntro}这一行是第 117 行，newState 是 false。productName 写 Si photodiode with preamp。productExp 写 Photodiode and preamp integrated with feedback resistance and capacitance。产品页二级标题也是这一句。thumbAlt 写 S8745 product photo。缩略图文件名是 k_s8745-01_-06_pp_xx.jpg。typeNameSort 写成 S08745-0001。类型的值和显示都写成 --。感光面积 2.4 × 2.4。光谱范围 190 to 1100。光灵敏度、暗电流、上升时间和截止频率都是 --。噪声等效功率 11.0×10<sup>-15</sup>。封装 Metal，封装类别 TO-5。冷却 Non-cooled。手册标 459 KB。另一只放在同一页。`,
        s8745SheetLead +
          "产品页噪声等效功率写成 11.0×10<sup>-15</sup>，对得上 11 fW/Hz<sup>1/2</sup>。产品页没有写光灵敏度 0.52 V/nW。产品页反向电压最大 20 V，手册写的是运放电源 ±20 V。窗材料石英玻璃，产品页规格表没有这一行。" +
          placeS8745,
      ]),
      page("S8745-06", "2022-05", part("S8745-06"), [
        "产品页没有写发布日期。说明、正文和六条特性与 S8745-01 相同，仍写 Rf=1 GΩ、Cf=5 pF 和 Highly resistance。aria-label 写 Si photodiode with preamp S8745-06。主图仍是 k_s8745-01_-06_pp_xx.jpg.thumb.252.252.jpg。alt 仍写 S8745 product photo。" +
          "一级标题写 S8745-06。",
        "规格表感光面积 2.4 × 2.4 mm。封装 Metal。封装类别 TO-5。反向电压最大 20 V。光谱范围 340 to 1100 nm。峰值 960 nm。噪声等效功率典型 8.0×10<sup>-15</sup> W/Hz<sup>1/2</sup>。没有光灵敏度这一行。" +
          s8745Measure +
          "光谱图和外形图的 data-asset、时间戳与 S8745-01 相同。" +
          s4797Docs,
        `${indexIntro}这一行是第 118 行，newState 是 false。productExp 与 S8745-01 相同。thumbAlt 仍写 S8745 product photo。typeNameSort 写成 S08745-0006。光谱范围的值写成 340 to 1100。噪声等效功率 8.0×10<sup>-15</sup>。下一行是第 119 行，S8746-01。它共用这份手册，是别的前缀。`,
        "手册窗材料是 Borosilicate glass，光谱范围 340 to 1100 nm，对得上产品页。光灵敏度 λ=λp 是 0.6 V/nW，产品页没有写。噪声等效功率 8 fW/Hz<sup>1/2</sup>，对得上 8.0×10<sup>-15</sup>。" +
          placeS8745,
      ]),
    ],
  },

  {
    id: "s8746-01",
    date: "2022-05",
    companyId: "hamamatsu",
    category: "product",
    title: "S8746-01：滨松带前置放大器的 TO-8 硅光电二极管",
    summary:
      "产品页没有写发布日期。手册与 S8745 相同，是 s8745-01_etc_kspd1065e.pdf。末页写 Information described in this material is current as of May 2022。最后一行写 Cat. No. KSPD1065E05 May 2022 DN，记为约 2022 年 5 月。索引 newState 是 false，是第 119 行。",
    applications: [],
    technologies: [],
    models: [
      page("S8746-01", "2022-05", part("S8746-01"), [
        "产品页没有写发布日期。导语写 Si photodiode with preamp。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句，和 S8745-01 的说明相同。noise. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。正文写 highly resistant。说明和可见特性都写成 Highly resistance。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Photodiode and preamp integrated with feedback resistance and capacitance。型号区 class 含 Type--Migration。可见特性六条与 S8745-01 相同，仍写 Rf=1 GΩ and Cf=5 pF，Ω 是 U+03A9。产品页没有写应用栏。下载标 459 KB/PDF。aria-label 写 Si photodiode with preamp S8746-01。主图 src 写成 k_s8746-01_pp_xx.jpg.thumb.252.252.jpg。alt 写 S8746-01 product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S8746-01。",
        "规格表感光面积 5.8 × 5.8 mm，× 是 U+00D7，两边有空格。封装 Metal。封装类别 TO-8。冷却 Non-cooled。反向电压最大 20 V。光谱范围 190 to 1100 nm。峰值 960 nm。噪声等效功率典型 15.0×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。没有光灵敏度、暗电流、上升时间和截止频率这些行。" +
          s8745Measure +
          "光谱图 data-asset 写成 kspdb0232eb.svg，字母是小写，和 S8745 相同。coreimg 时间戳 1635494707235。外形图 data-asset 写成 KSPDA0159EA.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0159ea.svg，时间戳 1635494580634。" +
          s4797Docs,
        `${indexIntro}这一行是第 119 行，newState 是 false。productName 写 Si photodiode with preamp。productExp 写 Photodiode and preamp integrated with feedback resistance and capacitance。产品页二级标题也是这一句。thumbAlt 写 S8746-01 product photo。缩略图文件名是 k_s8746-01_pp_xx.jpg。typeNameSort 写成 S08746-0001。类型的值和显示都写成 --。感光面积 5.8 × 5.8。光谱范围 190 to 1100。光灵敏度、暗电流、上升时间和截止频率都是 --。噪声等效功率 15.0×10<sup>-15</sup>。封装 Metal，封装类别 TO-8。冷却 Non-cooled。手册标 459 KB。索引地址 ${index}。下一行是第 120 行，S9055。它用 s9055_series_kpin1065e.pdf，是别的前缀。`,
        s8746SheetLead +
          "产品页噪声等效功率写成 15.0×10<sup>-15</sup>，对得上 15 fW/Hz<sup>1/2</sup>。产品页没有写光灵敏度 0.52 V/nW。产品页反向电压最大 20 V，手册写的是运放电源 ±20 V。窗材料是石英玻璃，产品页规格表没有这一行。外形图产品页文件名是 KSPDA0159EA.svg，和手册图号相同。" +
          placeS8745,
      ]),
    ],
  },

  {
    id: "s9055",
    date: "2017-09",
    companyId: "hamamatsu",
    category: "product",
    title: "S9055：滨松高频平坦响应 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。两只共用这一页。手册文件名是 s9055_series_kpin1065e.pdf。末页写 Information described in this material is current as of September 2017。最后一行写 Cat. No. KPIN1065E05 Sep. 2017 DN，记为约 2017 年 9 月。索引 newState 都是 false，是第 120 行和第 121 行。",
    applications: [],
    technologies: [],
    models: [
      page("S9055", "2017-09", part("S9055"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。amplifiers. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。说明写 The S9055 Si PIN photodiode delivers，photodiode 是单数。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Flat response characteristics up to high frequency bands。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S9055 Si PIN photodiode delivers a high-speed response exceeding 1 GHz at low bias voltage (V<sub>R</sub>=2 V). The low capacitance (less than 1 pF) makes the S9055 ideal for combination with high-speed trans-impedance amplifiers.。trans 和 impedance 之间有连字符。可见特性四条，行首是连字符，后面是一个普通空格：Flat response characteristics up to high frequency bands、High-speed response: 1.5 GHz (V<sub>R</sub>=2 V, -3 dB)、Low capacitance: 0.8 pF (V<sub>R</sub>=2 V)、Highly reliable package: 3-pin TO-18 package。产品页没有写应用栏。下载标 530 KB/PDF。aria-label 写 Si PIN photodiode S9055。主图 src 写成 k_s7912_s9055_pp_xx.jpg.thumb.252.252.jpg，文件名里还有 S7912。alt 写 S9055 product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S9055。",
        "规格表感光面积 φ0.2 mm，φ 是 U+03C6。封装 Metal。封装类别 TO-18。冷却 Non-cooled。反向电压最大 20 V。光谱范围 320 to 1000 nm。峰值 700 nm。光灵敏度典型 0.25 A/W。暗电流最大 100 pA。截止频率典型 1500 MHz。终端电容典型 0.8 pF。没有噪声等效功率这一行，也没有上升时间。" +
          s9055Measure +
          "光谱图是 jpeg，data-asset 写成 k_s9055_sr_xx,0.jpg，逗号在文件名里。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成 k-s9055-sr-xx%2C0.jpeg，时间戳 1635494130510。外形图 data-asset 写成 KPINA0071EB.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 时间戳 1635494580885。" +
          s4797Docs,
        `${indexIntro}这一行是第 120 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Flat response characteristics up to high frequency，没有 bands。产品页二级标题多了 bands。thumbAlt 写 S9055 product photo。缩略图文件名是 k_s7912_s9055_pp_xx.jpg。typeNameSort 写成 S09055。类型的值和显示都写成 --。感光面积的值写成 φ0.2，φ 是 U+03C6。光谱范围 320 to 1000。光灵敏度 0.25 A/W。暗电流 100 pA。上升时间是 --。截止频率 1500 MHz。终端电容 0.8 pF。噪声等效功率是 --。封装 Metal，封装类别 TO-18。冷却 Non-cooled。手册标 530 KB。另一只放在同一页。`,
        s9055SheetLead +
          "产品页截止频率写成 1500 MHz，对得上典型 1.5 GHz。产品页暗电流只写最大 100 pA，没有写典型 1 pA。产品页终端电容只写典型 0.8 pF，没有写最大 1.2 pF。产品页峰值 700 nm，对得上。" +
          placeS9055,
      ]),
      page("S9055-01", "2017-09", part("S9055-01"), [
        "产品页没有写发布日期。说明和正文把 photodiode 写成 photodiodes，deliver 是复数。特性第二条写成 High-speed response: 2 GHz (V<sub>R</sub>=2 V, -3 dB)，第三条写成 Low capacitance: 0.5 pF (V<sub>R</sub>=2 V)。二级标题与 S9055 相同，都有 bands。aria-label 写 Si PIN photodiode S9055-01。主图仍是 k_s7912_s9055_pp_xx.jpg.thumb.252.252.jpg。alt 仍写 S9055 product photo。" +
          "一级标题写 S9055-01。",
        "规格表感光面积 φ0.1 mm。封装 Metal。封装类别 TO-18。反向电压最大 20 V。光谱范围 320 to 1000 nm。峰值 700 nm。光灵敏度典型 0.25 A/W。暗电流最大 100 pA。截止频率典型 2000 MHz。终端电容典型 0.5 pF。没有噪声等效功率这一行。" +
          s9055Measure +
          "光谱图和外形图的 data-asset、时间戳与 S9055 相同。" +
          s4797Docs,
        `${indexIntro}这一行是第 121 行，newState 是 false。productExp 写 Flat response characteristics up to high frequency bands，有 bands。typeNameSort 写成 S09055-0001。感光面积的值写成 φ0.1。截止频率 2000 MHz。终端电容 0.5 pF。下一行是第 122 行，S9119-01。它用 s9119-01_kpin1094e.pdf，是别的前缀。`,
        "手册截止频率典型 2 GHz，产品页写成 2000 MHz。终端电容典型 0.5 pF、最大 0.75 pF，产品页只写典型 0.5 pF。暗电流最大仍是 100 pA。" +
          placeS9055,
      ]),
    ],
  },

  {
    id: "s9119-01",
    date: "2025-12",
    companyId: "hamamatsu",
    category: "product",
    title: "S9119-01：滨松可见到近红外的宽指向 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s9119-01_kpin1094e.pdf。末页写 Information described in this material is current as of December 2025。最后一行写 Cat. No. KPIN1094E02 Dec. 2025 DN，记为约 2025 年 12 月。索引 newState 是 false，是第 122 行。",
    applications: [],
    technologies: [],
    models: [
      page("S9119-01", "2025-12", part("S9119-01"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。resin. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面有一个空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Si PIN photodiode for visible to near infrared。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S9119-01 is a wide directional Si PIN photodiode in a TO-18 package with a potted transparent epoxy resin.。可见特性四条，行首是连字符，后面是一个普通空格：Resin potting type、Low dark current、Low capacitance, high-speed response、Wide directivity。产品页没有写应用栏。下载标 590 KB/PDF。aria-label 写 Si PIN photodiode S9119-01。主图 src 写成 k_s9119-01_pp_xx.jpg.thumb.252.252.jpg。alt 写 S9119-01 product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S9119-01。",
        "规格表感光面积 0.88 × 0.88 mm，× 是 U+00D7，两边有空格。封装 Metal。封装类别 TO-18。冷却 Non-cooled。反向电压最大 30 V。光谱范围 320 to 1060 nm。峰值 920 nm。光灵敏度典型 0.63 A/W。暗电流最大 1000 pA。截止频率典型 80 MHz。终端电容典型 5 pF。没有噪声等效功率这一行，也没有上升时间。" +
          s9119Measure +
          "光谱图是 svg，data-asset 写成 kpinb0446ea.svg，字母是小写。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 时间戳 1635494174548。外形图 data-asset 写成 KPINA0126.svg，没有字母后缀。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kpina0126.svg，时间戳 1767580208640。" +
          s4797Docs,
        `${indexIntro}这一行是第 122 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Si PIN photodiode for visible to near infrared。产品页二级标题也是这一句。thumbAlt 写 S9119-01 product photo。缩略图文件名是 k_s9119-01_pp_xx.jpg。typeNameSort 写成 S09119-0001。类型的值和显示都写成 --。感光面积 0.88 × 0.88。光谱范围 320 to 1060。光灵敏度 0.63 A/W。暗电流 1000 pA。上升时间是 --。截止频率 80 MHz。终端电容 5 pF。噪声等效功率是 --。封装 Metal，封装类别 TO-18。冷却 Non-cooled。手册标 590 KB。索引地址 ${index}。下一行是第 123 行，S9195。它用 s9195_kpin1068e.pdf，是别的前缀。`,
        s9119SheetLead +
          "产品页光灵敏度 0.63 A/W，测量条件写 λ=870 nm，对得上。产品页暗电流只写最大 1000 pA，对得上最大 1 nA，没有写典型 0.01 nA。产品页截止频率 80 MHz、终端电容 5 pF、峰值 920 nm，对得上。产品页没有写短路电流。窗材料环氧树脂，产品页规格表没有这一行。" +
          placeS9119,
      ]),
    ],
  },

  {
    id: "s9195",
    date: "2017-09",
    companyId: "hamamatsu",
    category: "product",
    title: "S9195：滨松紫光激光探测用 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s9195_kpin1068e.pdf。末页写 Information described in this material is current as of September 2017。最后一行写 Cat. No. KPIN1068E02 Sep. 2017 DN，记为约 2017 年 9 月。索引 newState 是 false，是第 123 行。",
    applications: [],
    technologies: [],
    models: [
      page("S9195", "2017-09", part("S9195"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。area. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面有一个空格。各条特性之间也是连字符，连字符前面没有空格，后面有一个空格。violet-lasers 和 high-speed 中间是连字符。λ 是 U+03BB。感光面积的 × 是 U+00D7，两边有空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Si PIN photodiode for violet-laser detection。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S9195 is a Si PIN photodiode designed to have enhanced sensitivity in the emission wavelength range of violet-lasers. A high-speed response is achieved despite the large photosensitive area.。可见特性四条，行首是连字符，后面是一个普通空格：High sensitivity: 0.28 A/W typ. (λ=405 nm)、High-speed response: 50 MHz typ. (V<sub>R</sub>=10 V)、Photosensitive area: 5.0 × 5.0 mm、TO-8 metal package。产品页没有写应用栏。下载标 514 KB/PDF。aria-label 写 Si PIN photodiode S9195。主图 src 写成 k_s9195_pp_xx.jpg.thumb.252.252.jpg。alt 写 S9195 product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S9195。",
        "规格表感光面积 5.0 × 5.0 mm，× 是 U+00D7，两边有空格。封装 Metal。封装类别 TO-8。冷却 Non-cooled。反向电压最大 20 V。光谱范围 320 to 1000 nm。峰值 840 nm。光灵敏度典型 0.28 A/W。暗电流最大 5000 pA。截止频率典型 50 MHz。终端电容典型 60 pF。噪声等效功率典型 2.5×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。没有上升时间。" +
          s9195Measure +
          "光谱图是 jpg，data-asset 写成 k_s9195_sr_xx,0.jpg，文件名里有逗号。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成 k-s9195-sr-xx%2C0.jpeg，下划线换成连字符，逗号写成 %2C，时间戳 1635494131030。外形图 data-asset 写成 KPINA0094EB.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kpina0094eb.svg，时间戳 1635494647015。" +
          s4797Docs,
        `${indexIntro}这一行是第 123 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Si PIN photodiode for violet-laser detection。产品页二级标题也是这一句。thumbAlt 写 S9195 product photo。缩略图文件名是 k_s9195_pp_xx.jpg。typeNameSort 写成 S09195。类型的值和显示都写成 --。感光面积 5.0 × 5.0。光谱范围 320 to 1000。光灵敏度 0.28 A/W。暗电流 5000 pA。上升时间是 --。截止频率 50 MHz。终端电容 60 pF。噪声等效功率的值写成 2.5×10<sup>-14</sup>，显示写成 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-8。冷却 Non-cooled。手册标 514 KB。索引地址 ${index}。下一行是第 124 行，S9219。第 125 行 S9219-01 同一前缀，手册都是 s9219_series_kspd1063e.pdf。`,
        s9195SheetLead +
          "产品页光灵敏度 0.28 A/W，测量条件写 λ=405 nm，对得上典型值，没有写最小 0.25 A/W。产品页暗电流只写最大 5000 pA，对得上最大 5 nA，没有写典型 0.5 nA。产品页截止频率只写典型 50 MHz，没有写最小 30 MHz。产品页测量条件没有写 RL=50 Ω，也没有写 -3 dB。产品页终端电容只写典型 60 pF，没有写最大 80 pF。产品页噪声等效功率写成 2.5×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，指数和 1/2 都是上标。手册文本层 × 两边有空格，指数和 1/2 都没有写成上标。产品页峰值 840 nm，对得上。窗材料写在外形图注里，产品页规格表没有这一行。" +
          placeS9195,
      ]),
    ],
  },

  {
    id: "s9219",
    date: "2020-11",
    companyId: "hamamatsu",
    category: "product",
    title: "S9219：滨松人眼光谱响应的硅光电二极管",
    summary:
      "产品页没有写发布日期。两只共用这一页。手册文件名是 s9219_series_kspd1063e.pdf。末页写 Information described in this material is current as of November 2020。最后一行写 Cat. No. KSPD1063E07 Nov. 2020 DN，记为约 2020 年 11 月。索引 newState 都是 false，是第 124 行和第 125 行。",
    applications: [],
    technologies: [],
    models: [
      page("S9219", "2020-11", part("S9219"), [
        "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句，从 Features 起句，没有正文。Features 和连字符之间没有空格，连字符后面有一个空格。各条特性之间也是连字符，连字符前面没有空格，后面有一个空格。visible-compensated 中间是连字符。感光面积的 φ 是 U+03C6。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Spectral response like human eye。二级标题下面是一个只含不换行空格的 p，U+00A0，然后直接是特性，没有正文段。可见特性三条，行首是连字符，后面是一个普通空格：Accurate visible-compensated filter is used、High reliable metal package、Metal package with BNC connector (photosensitive area: φ11.3 mm)。第一条句末没有句号。产品页没有写应用栏。下载标 473 KB/PDF。aria-label 写 Si photodiode S9219。主图 src 写成 k_s7160_9219_pp_xx.jpg.thumb.252.252.jpg。alt 写 S9219 product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S9219。",
        "规格表感光面积 φ11.3 mm，φ 是 U+03C6。封装 Metal。封装类别 With filter。冷却 Non-cooled。反向电压最大 5 V。光谱范围 380 to 780 nm。峰值 550 nm。光灵敏度典型 0.24 A/W。暗电流最大 500 pA。上升时间典型 2.5 μs，μ 是 U+03BC。终端电容典型 1100 pF。没有截止频率，也没有噪声等效功率。" +
          s9219Measure +
          "光谱图是 svg，data-asset 写成 kspdb0227ee.svg，字母是小写。目录名是 03_15_new_Product_graph_svg。coreimg 时间戳 1635494707490。外形图是 jpg，data-asset 写成 k_s9219_do_xx,0.jpg，文件名里有逗号。目录名是 03_03_Dimensional Outline，Outline 的 O 是大写，前面有一个空格。coreimg 文件名写成 k-s9219-do-xx%2C0.jpeg，下划线换成连字符，逗号写成 %2C，时间戳 1635494318300。" +
          s4797Docs,
        `${indexIntro}这一行是第 124 行，newState 是 false。productName 写 Si photodiode。productExp 写 Spectral response like human eye。产品页二级标题也是这一句。thumbAlt 写 S9219 product photo。缩略图文件名是 k_s7160_9219_pp_xx.jpg。typeNameSort 写成 S09219。类型的值和显示都写成 --。感光面积 φ11.3，φ 是 U+03C6。光谱范围 380 to 780。光灵敏度 0.24 A/W。暗电流 500 pA。上升时间 2.5 μs，μ 是 U+03BC。截止频率是 --。终端电容 1100 pF。噪声等效功率是 --。封装 Metal，封装类别 With filter。冷却 Non-cooled。手册标 473 KB。索引地址 ${index}。下一行是第 125 行，S9219-01，同一前缀，放在这一页。`,
        s9219SheetLead +
          "产品页光灵敏度 0.24 A/W，测量条件写 λ=λp，对得上典型值。产品页暗电流只写最大 500 pA，没有写典型 50 pA。产品页上升时间 2.5 μs，μ 是 U+03BC。手册单位是 µs，µ 是 U+00B5，条件还有 RL=1 kΩ。产品页测量条件只写 VR=0 V。产品页终端电容 1100 pF，对得上。手册条件是 f=10 kHz，产品页测量条件写成 f=1 kHz。产品页峰值 550 nm、光谱范围 380 to 780 nm，对得上。产品页第三条特性没有写 S9219:，面积符号是 φ，φ 是 U+03C6。手册写成 S9219:，面积符号是 ϕ，ϕ 是 U+03D5，括注另起一行。手册第一条句末有句号，产品页没有。产品页没有写短路电流，也没有写工作温度和贮存温度。外形图产品页是 jpg，不是 KSPDA0077EB。" +
          placeS9219,
      ]),
      page("S9219-01", "2020-11", part("S9219-01"), [
        "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句，从 Features 起句，没有正文。Features 和连字符之间没有空格，连字符后面有一个空格。各条特性之间也是连字符，连字符前面没有空格，后面有一个空格。visible-compensated 和 TO-5 中间是连字符。感光面积的 × 是 U+00D7，两边有空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Spectral response like human eye。二级标题下面是一个只含不换行空格的 p，U+00A0，然后直接是特性，没有正文段。可见特性三条，行首是连字符，后面是一个普通空格：Accurate visible-compensated filter is used、High reliable metal package、TO-5 (active area: 3.6 × 3.6 mm)。第一条句末没有句号。产品页没有写应用栏。下载标 473 KB/PDF。aria-label 写 Si photodiode S9219-01。主图 src 写成 k_s7160-01_9219-01_pp_xx.jpg.thumb.252.252.jpg。alt 写 S9219-01 product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S9219-01。",
        "规格表感光面积 3.6 × 3.6 mm，× 是 U+00D7，两边有空格。封装 Metal。封装类别写成 TO-5，下一行 with filter，中间是 br。冷却 Non-cooled。反向电压最大 5 V。光谱范围 380 to 780 nm。峰值 550 nm。光灵敏度典型 0.22 A/W。暗电流最大 50 pA。上升时间典型 0.5 μs，μ 是 U+03BC。终端电容典型 150 pF。没有截止频率，也没有噪声等效功率。" +
          s9219Measure +
          "光谱图是 svg，data-asset 写成 kspdb0227ee.svg，字母是小写。目录名是 03_15_new_Product_graph_svg。coreimg 时间戳 1635494707490。外形图 data-asset 写成 KSPDA0078EB.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0078eb.svg，时间戳 1635494546416。" +
          s4797Docs,
        `${indexIntro}这一行是第 125 行，newState 是 false。productName 写 Si photodiode。productExp 写 Spectral response like human eye。产品页二级标题也是这一句。thumbAlt 写 S9219-01 product photo。缩略图文件名是 k_s7160-01_9219-01_pp_xx.jpg。typeNameSort 写成 S09219-0001。类型的值和显示都写成 --。感光面积 3.6 × 3.6。光谱范围 380 to 780。光灵敏度 0.22 A/W。暗电流 50 pA。上升时间 0.5 μs，μ 是 U+03BC。截止频率是 --。终端电容 150 pF。噪声等效功率是 --。封装 Metal。封装类别的值写成 TO-5<br>with filter，br 后面另起一行 with filter。冷却 Non-cooled。手册标 473 KB。索引地址 ${index}。下一行是第 126 行，S9295。第 127 行 S9295-01 同一前缀，手册都是 s9295_series_kspd1064e.pdf。`,
        s9219SheetLead +
          "产品页光灵敏度 0.22 A/W，测量条件写 λ=λp，对得上典型值。产品页暗电流只写最大 50 pA，没有写典型 10 pA。产品页上升时间 0.5 μs，μ 是 U+03BC。手册单位是 µs，µ 是 U+00B5，条件还有 RL=1 kΩ。产品页测量条件只写 VR=0 V。产品页终端电容 150 pF，对得上。手册条件是 f=10 kHz，产品页测量条件写成 f=1 kHz。产品页峰值 550 nm、光谱范围 380 to 780 nm，对得上。产品页第三条特性写成 TO-5 (active area: 3.6 × 3.6 mm)，active 不是 photosensitive，也没有写 S9219-01:。产品页没有写短路电流，也没有写工作温度和贮存温度。外形图产品页资源名是 KSPDA0078EB.svg，对得上图号。" +
          placeS9219,
      ]),
    ],
  },

  {
    id: "s9295",
    date: "2021-02",
    companyId: "hamamatsu",
    category: "product",
    title: "S9295：滨松带前置放大器和制冷器的大面积硅光电二极管",
    summary:
      "产品页没有写发布日期。两只共用这一页。手册文件名是 s9295_series_kspd1064e.pdf。末页写 Information described in this material is current as of February, 2021。最后一行写 Cat. No. KSPD1064E04 Feb. 2021 DN，记为约 2021 年 2 月。索引 newState 都是 false，是第 126 行和第 127 行。",
    applications: [],
    technologies: [],
    models: [
      page("S9295", "2021-02", part("S9295"), [
        "产品页没有写发布日期。导语写 Si photodiode with preamp，photodiode 是单数。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。起句写成 THe，H 是大写。noise. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面有一个空格。各条特性之间也是连字符，连字符前面没有空格，后面有一个空格。low-light-level、TE-cooler 和 I-V 中间是连字符。反馈电阻的 Ω 是 U+03A9。制冷特性的 Δ 是 U+0394，℃ 是 U+2103。感光面积的 × 是 U+00D7，两边有空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Large area photodiode integrated with op amp and TE-cooler。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文起句也写成 THe S9295 is。可见特性九条，行首是连字符，后面是一个普通空格：Large photosensitive area: 10 × 10 mm、UV to NIR Si photodiode optimized for precision photometry、Compact hermetic package with sapphire window、High precision FET input operational amplifier、High gain: Rf=10 GΩ、Low noise and NEP、High cooling efficiency: ΔT=50 ℃、High stability with thermistor、Highly resistant to EMC noise。产品页没有写应用栏。下载标 459 KB/PDF。aria-label 写 Si photodiode with preamp S9295。主图 src 写成 k_s9295_s8785_pp_xx.jpg.thumb.252.252.jpg。alt 写 S9295 product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S9295。",
        "规格表感光面积 10 × 10 mm，× 是 U+00D7，两边有空格。封装 Metal。封装类别 --。冷却 TE-cooled。光谱范围 190 to 1100 nm。峰值 960 nm。噪声等效功率典型 4.0×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。没有光灵敏度，没有暗电流，没有上升时间，没有截止频率，也没有终端电容。" +
          s9295Measure +
          "光谱图是 jpg，data-asset 写成 k_s9295_sr_xx,0.jpg，文件名里有逗号。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成 k-s9295-sr-xx%2C0.jpeg，下划线换成连字符，逗号写成 %2C，时间戳 1635494132324。外形图 data-asset 写成 KSPDA0071EC.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0071ec.svg，时间戳 1635494546671。" +
          s4797Docs,
        `${indexIntro}这一行是第 126 行，newState 是 false。productName 写 Si photodiode with preamp。productExp 写 Large area photodiode integrated with op amp and TE-cooler。产品页二级标题也是这一句。thumbAlt 写 S9295 product photo。缩略图文件名是 k_s9295_s8785_pp_xx.jpg。typeNameSort 写成 S09295。类型的值和显示都写成 --。感光面积 10 × 10。光谱范围 190 to 1100。光灵敏度是 --。暗电流是 --。上升时间是 --。截止频率是 --。终端电容是 --。噪声等效功率的值写成 4.0×10<sup>-15</sup>，显示写成 W/Hz<sup>1/2</sup>。封装 Metal。封装类别是 --。冷却 TE-cooled。手册标 459 KB。索引地址 ${index}。下一行是第 127 行，S9295-01，同一前缀，放在这一页。`,
        s9295SheetLead +
          "产品页噪声等效功率写成 4.0×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，指数和 1/2 都是上标。手册写成 4，单位 fW/Hz1/2，1/2 没有写成上标。条件 λ=λp, f=10 Hz，对得上。手册这一列还写 Td=-25 °C，产品页测量条件没有写元件温度。产品页峰值 960 nm、光谱范围 190 to 1100 nm，对得上。产品页没有写光灵敏度 0.9 V/nW 和 5.1 V/nW，也没有写输出噪声 20 µV、截止频率 190 Hz、失调电压、输出幅度、供电电流和热敏电阻 86 kΩ。产品页制冷写成一条，ΔT=50 ℃，℃ 是 U+2103。手册把两只分成两行，温度写成 °C。产品页正文起句是 THe。手册写成 The S9295 series。外形图产品页资源名是 KSPDA0071EC.svg，对得上图号。接线图写 S9295: Two-stage。" +
          placeS9295,
      ]),
      page("S9295-01", "2021-02", part("S9295-01"), [
        "产品页没有写发布日期。导语写 Si photodiode with preamp，photodiode 是单数。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。起句写成 The。noise. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面有一个空格。各条特性之间也是连字符，连字符前面没有空格，后面有一个空格。low-light-level、TE-cooler 和 I-V 中间是连字符。反馈电阻的 Ω 是 U+03A9。制冷特性的 Δ 是 U+0394，℃ 是 U+2103。感光面积的 × 是 U+00D7，两边有空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Large area photodiode integrated with op amp and TE-cooler。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文起句写成 The S9295-01 is。可见特性九条，行首是连字符，后面是一个普通空格：Large photosensitive area: 10 × 10 mm、UV to NIR Si photodiode optimized for precision photometry、Compact hermetic package with sapphire window、High precision FET input operational amplifier、High gain: Rf=10 GΩ、Low noise and NEP、High cooling efficiency: ΔT=30 ℃、High stability with thermistor、Highly resistant to EMC noise。产品页没有写应用栏。下载标 459 KB/PDF。aria-label 写 Si photodiode with preamp S9295-01。主图 src 写成 k_s9295-01_s8785-01_pp_xx.jpg.thumb.252.252.jpg。alt 写 S9295-01 product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S9295-01。",
        "规格表感光面积 10 × 10 mm，× 是 U+00D7，两边有空格。封装 Metal。封装类别 --。冷却 TE-cooled。光谱范围 190 to 1100 nm。峰值 960 nm。噪声等效功率典型 5.0×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。没有光灵敏度，没有暗电流，没有上升时间，没有截止频率，也没有终端电容。" +
          s9295Measure +
          "光谱图是 jpg，data-asset 写成 k_s9295_sr_xx,0.jpg，文件名里有逗号。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成 k-s9295-sr-xx%2C0.jpeg，下划线换成连字符，逗号写成 %2C，时间戳 1635494132324。外形图 data-asset 写成 KSPDA0079EB.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0079eb.svg，时间戳 1635494546950。" +
          s4797Docs,
        `${indexIntro}这一行是第 127 行，newState 是 false。productName 写 Si photodiode with preamp。productExp 写 Large area photodiode integrated with op amp and TE-cooler。产品页二级标题也是这一句。thumbAlt 写 S9295-01 product photo。缩略图文件名是 k_s9295-01_s8785-01_pp_xx.jpg。typeNameSort 写成 S09295-0001。类型的值和显示都写成 --。感光面积 10 × 10。光谱范围 190 to 1100。光灵敏度是 --。暗电流是 --。上升时间是 --。截止频率是 --。终端电容是 --。噪声等效功率的值写成 5.0×10<sup>-15</sup>，显示写成 W/Hz<sup>1/2</sup>。封装 Metal。封装类别是 --。冷却 TE-cooled。手册标 459 KB。索引地址 ${index}。下一行是第 128 行，S9674。它用 s9674_kspd1070e.pdf，是别的前缀。`,
        s9295SheetLead +
          "产品页噪声等效功率写成 5.0×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，指数和 1/2 都是上标。手册写成 5，单位 fW/Hz1/2，1/2 没有写成上标。条件 λ=λp, f=10 Hz，对得上。手册这一列还写 Td=-5 °C，产品页测量条件没有写元件温度。产品页峰值 960 nm、光谱范围 190 to 1100 nm，对得上。产品页没有写光灵敏度，也没有写输出噪声 25 µV、截止频率 180 Hz 和热敏电阻 30 kΩ。产品页制冷写成一条，ΔT=30 ℃，℃ 是 U+2103。手册写成 S9295-01: ΔT=30 °C，冒号前面没有空格。绝对最大制冷器电压写成 5 V*3，注写 S9295-01: 3.7 V。产品页正文起句是 The。外形图产品页资源名是 KSPDA0079EB.svg，对得上图号。接线图写 S9295-01: One-stage。" +
          placeS9295,
      ]),
    ],
  },

  {
    id: "s9674",
    date: "2015-07",
    companyId: "hamamatsu",
    category: "product",
    title: "S9674：滨松可无铅回流焊的表面贴装硅光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s9674_kspd1070e.pdf。末页写 Information described in this material is current as of July, 2015。最后一行写 Cat. No. KSPD1070E05 Jul. 2015 DN，记为约 2015 年 7 月。索引 newState 是 false，是第 128 行。",
    applications: [],
    technologies: [],
    models: [
      page("S9674", "2015-07", part("S9674"), [
        "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。board. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。各条特性之间也是连字符，连字符前后都没有空格。lead-free 中间是连字符。温度写成 +125  °C，125 和 ° 之间有两个空格，° 是 U+00B0。感光面积的 × 是 U+00D7，两边有空格。λ 是 U+03BB。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Applicable to lead-free solder reflow and wide temperature range。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S9674 is a photodiode that is applicable to lead-free solder reflow and has an extremely wide operating and storage temperature range (-40 to +125 °C). The small and thin leadless package allows reducing the mount area on a printed circuit board.。可见正文的 125 和 ° 之间是一个空格。可见特性五条，行首是连字符，后面是一个普通空格：Suitable for lead-free solder reflow、Surface mount type, small and thin leadless package、Operating/storage temperature: -40 to +125 °C、Photosensitive area: 2 × 2 mm、High sensitivity: 0.7 A/W (λ=960 nm)。可见特性的 125 和 ° 之间也是一个空格。产品页没有写应用栏。下载标 224 KB/PDF。aria-label 写 Si photodiode S9674。主图 src 写成 k_s9674_pp_xx.jpg.thumb.252.252.jpg。alt 写 S9674 product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S9674。",
        "规格表感光面积 2.0 × 2.0 mm，× 是 U+00D7，两边有空格。封装 Glass epoxy。封装类别 Surface mount type。冷却 Non-cooled。反向电压最大 10 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.7 A/W。暗电流最大 1000 pA。上升时间典型 2 μs，μ 是 U+03BC。终端电容典型 500 pF。没有截止频率，也没有噪声等效功率。" +
          s9674Measure +
          "光谱图是 svg，data-asset 写成 KSPDB0248EA.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kspdb0248ea.svg，时间戳 1635494723031。外形图 data-asset 写成 KSPDA0179EC.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0179ec.svg，时间戳 1635494647290。" +
          s9674Docs,
        `${indexIntro}这一行是第 128 行，newState 是 false。productName 写 Si photodiode。productExp 写 Suitable for lead-free solder reflow, operating/storage temperature: -40 to +125 °C，° 是 U+00B0。产品页二级标题写成 Applicable to lead-free solder reflow and wide temperature range，和索引这一句不同。thumbAlt 写 S9674 product photo。缩略图文件名是 k_s9674_pp_xx.jpg。typeNameSort 写成 S09674。类型的值和显示都写成 --。感光面积 2.0 × 2.0。光谱范围 320 to 1100。光灵敏度 0.7 A/W。暗电流 1000 pA。上升时间 2 μs，μ 是 U+03BC。截止频率是 --。终端电容 500 pF。噪声等效功率是 --。封装 Glass epoxy，封装类别 Surface mount type。冷却 Non-cooled。手册标 224 KB。索引地址 ${index}。下一行是第 129 行，S9981-01CT。它用 s9981-01ct_kspd1089e.pdf，是别的前缀。`,
        s9674SheetLead +
          "产品页光灵敏度 0.7 A/W，测量条件写 λ=λp，对得上典型值，没有写最小 0.6 A/W。特性写成 λ=960 nm，手册条件写成 λ=λp，峰值是 960 nm。产品页暗电流只写最大 1000 pA，对得上最大 1 nA，没有写典型 0.01 nA。产品页测量条件把暗电流写成 VR==5 V，等号是两个。手册写成 VR=5 V。产品页上升时间 2 μs，对得上，测量条件没有写上升时间。手册条件还有 RL=1 kΩ 和 10 to 90%。产品页终端电容 500 pF，对得上。手册条件是 f=10 kHz，产品页测量条件写成 f=1 MHz。产品页峰值 960 nm、光谱范围 320 to 1100 nm、反向电压 10 V，对得上。产品页规格表感光面积写成 2.0 × 2.0 mm，特性写成 2 × 2 mm。产品页没有写短路电流、半值角和温度系数。外形图产品页资源名是 KSPDA0179EC.svg，对得上图号。光谱图产品页资源名是 KSPDB0248EA.svg，对得上图号。" +
          placeS9674,
      ]),
    ],
  },

  {
    id: "s9981-01ct",
    date: "2023-03",
    companyId: "hamamatsu",
    category: "product",
    title: "S9981-01CT：滨松可无铅回流焊的表面贴装硅光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s9981-01ct_kspd1089e.pdf。末页写 Information described in this material is current as of March 2023。最后一行写 Cat. No. KSPD1089E02 Mar. 2023 DN，记为约 2023 年 3 月。索引 newState 是 false，是第 129 行。",
    applications: [],
    technologies: [],
    models: [
      page("S9981-01CT", "2023-03", part("S9981-01CT"), [
        "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。正文里的 reﬂow 把 fl 写成 ﬂ，ﬂ 是 U+FB02。特性里的 reflow 是普通字母。board. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。各条特性之间也是连字符，连字符前后都没有空格。lead-free 中间是连字符。正文温度写成 +125 °C，125 和 ° 之间是一个空格。特性温度写成 +125  °C，125 和 ° 之间有两个空格，° 是 U+00B0。感光面积的 × 是 U+00D7，两边有空格。λ 是 U+03BB。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Applicable to lead-free solder reﬂow and wide temperature range，reﬂow 的 ﬂ 是 U+FB02。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S9981-01CT is a photodiode that is applicable to lead-free solder reﬂow and has an extremely wide operating and storage temperature range (-40 to +125 °C). The small and thin leadless package allows reducing the mount area on a printed circuit board.。可见特性五条，行首是连字符，后面是一个普通空格：Suitable for lead-free solder reflow、Surface mount type, small and thin leadless package、Operating/storage temperature: -40 to +125 °C、Photosensitive area: 1.3 × 1.3 mm、High sensitivity: 0.65 A/W (λ=960 nm)。可见特性的 125 和 ° 之间是一个空格。产品页没有写应用栏。下载标 460 KB/PDF。aria-label 写 Si photodiode S9981-01CT。主图 src 写成 k_s9981-01ct_pp_xx.jpg.thumb.252.252.jpg。alt 写 S9981-01CT product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S9981-01CT。",
        "规格表感光面积 1.3 × 1.3 mm，× 是 U+00D7，两边有空格。封装 Glass epoxy。封装类别 Surface mount type。冷却 Non-cooled。反向电压最大 10 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.65 A/W。暗电流最大 1000 pA。上升时间典型 0.5 μs，μ 是 U+03BC。终端电容典型 200 pF。没有截止频率，也没有噪声等效功率。" +
          s9981Measure +
          "光谱图是 svg，data-asset 写成 KSPDB0385EA.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kspdb0385ea.svg，时间戳 1635494741606。外形图 data-asset 写成 KSPDA0218EA,0.svg，文件名里有逗号。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0218ea%2C0.svg，逗号写成 %2C，时间戳 1635494682796。" +
          s9674Docs,
        `${indexIntro}这一行是第 129 行，newState 是 false。productName 写 Si photodiode。productExp 写 Applicable to lead-free solder reﬂow and wide temperature range，reﬂow 的 ﬂ 是 U+FB02。产品页二级标题也是这一句。thumbAlt 写 S9981-01CT product photo。缩略图文件名是 k_s9981-01ct_pp_xx.jpg。typeNameSort 写成 S09981-0001CT。类型的值和显示都写成 --。感光面积 1.3 × 1.3。光谱范围 320 to 1100。光灵敏度 0.65 A/W。暗电流 1000 pA。上升时间 0.5 μs，μ 是 U+03BC。截止频率是 --。终端电容 200 pF。噪声等效功率是 --。封装 Glass epoxy，封装类别 Surface mount type。冷却 Non-cooled。手册标 460 KB。索引地址 ${index}。下一行是第 130 行，S10043。它用 s10043_kspd1072e.pdf，是别的前缀。`,
        s9981SheetLead +
          "产品页光灵敏度 0.65 A/W，测量条件写 λ=λp，对得上典型值，没有写最小 0.55 A/W。特性写成 λ=960 nm，手册条件写成 λ=λp，峰值是 960 nm。产品页暗电流只写最大 1000 pA，对得上最大 1 nA，没有写典型 0.01 nA。产品页测量条件把暗电流写成 VR==5 V，等号是两个。手册写成 VR=5 V。产品页上升时间 0.5 μs，μ 是 U+03BC。手册单位是 µs，µ 是 U+00B5，条件还有 RL=1 kΩ 和 10 to 90%。产品页测量条件没有写上升时间。产品页终端电容只写典型 200 pF，没有写最大 400 pF。手册条件是 f=10 kHz，产品页测量条件写成 f=1 MHz。产品页峰值 960 nm、光谱范围 320 to 1100 nm、反向电压 10 V、感光面积 1.3 × 1.3 mm，对得上。产品页特性第一条写成 Suitable for lead-free solder reflow。手册写成 Compatible with lead-free reflow soldering。产品页第二条写成 small and thin。手册写成 compact, thin。产品页正文和二级标题把 reflow 写成 reﬂow。手册正文写成 reflow。产品页没有写短路电流、半功率角、温度系数和密封材料。光谱图产品页资源名是 KSPDB0385EA.svg，对得上图号。外形图产品页资源名多了逗号和 0，手册图号是 KSPDA0218EA。" +
          placeS9981,
      ]),
    ],
  },

  {
    id: "s10043",
    date: "2016-12",
    companyId: "hamamatsu",
    category: "product",
    title: "S10043：滨松真空紫外探测用硅光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s10043_kspd1072e.pdf。末页写 Information described in this material is current as of December 2016。最后一行写 Cat. No. KSPD1072E03 Dec. 2016 DN，记为约 2016 年 12 月。索引 newState 是 false，是第 130 行。",
    applications: [],
    technologies: [],
    models: [
      page("S10043", "2016-12", part("S10043"), [
        "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。cm2. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。两条特性之间也是连字符，连字符前后都没有空格。description 里的 cm2 没有写成上标。λ 是 U+03BB。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Highly reliable photodiode for VUV detection。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S10043 is a Si photodiode designed to detect high-power ArF excimer lasers (193 nm) with high accuracy and stability. By combining our newly developed technologies for forming ultra-thin PN junctions and high-reliability ultra-thin metal films, the S10043 shows almost no change in sensitivity even after exposure to ArF excimer laser beam of 1 kJ/cm<sup>2</sup>.。可见正文的 films 是普通字母，cm 的 2 是上标。可见特性两条，行首是连字符，后面是一个普通空格：Greatly improved sensitivity stability even after exposure to ArF (λ=193 nm) excimer laser.、Windowless package。第一条句末有句号。产品页没有写应用栏。下载标 176 KB/PDF。aria-label 写 Si photodiode S10043。主图 src 写成 k_s10043_pp_xx.jpg.thumb.252.252.jpg。alt 写 Si photodiode product photo，没有写型号。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S10043。",
        "规格表感光面积 10 × 10 mm，× 是 U+00D7，两边有空格。封装 Ceramic。封装类别 Unsealed。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1000 nm。峰值 720 nm。光灵敏度典型 0.015 A/W。暗电流最大 1000 pA。上升时间典型 9 μs，μ 是 U+03BC。终端电容典型 4000 pF。没有截止频率，也没有噪声等效功率。" +
          s10043Measure +
          "光谱图是 jpg，data-asset 写成 k_s10043_sr_xx,0.jpg，文件名里有逗号。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成 k-s10043-sr-xx%2C0.jpeg，下划线换成连字符，逗号写成 %2C，时间戳 1635494108018。外形图 data-asset 写成 KSPDA0171EB.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0171eb.svg，时间戳 1635494547199。" +
          s10043Docs,
        `${indexIntro}这一行是第 130 行，newState 是 false。productName 写 Si photodiode。productExp 写 Highly reliable photodiode for VUV detection。产品页二级标题也是这一句。thumbAlt 写 Si photodiode product photo，没有写型号。缩略图文件名是 k_s10043_pp_xx.jpg。typeNameSort 写成 S10043。类型的值和显示都写成 For VUV detection。感光面积 10 × 10。光谱范围 190 to 1000。光灵敏度 0.015 A/W。暗电流 1000 pA。上升时间 9 μs，μ 是 U+03BC。截止频率是 --。终端电容 4000 pF。噪声等效功率是 --。封装 Ceramic，封装类别 Unsealed。冷却 Non-cooled。手册标 176 KB。索引地址 ${index}。下一行是第 131 行，S10625-01CT。它用 s10625-01ct_kspd1081e.pdf，是别的前缀。`,
        s10043SheetLead +
          "产品页光灵敏度写成 0.015 A/W，测量条件写 λ=193 nm。手册写成典型 15 mA/W，15 mA/W 等于 0.015 A/W，没有写最小 10 mA/W。产品页暗电流只写最大 1000 pA，对得上最大 1 nA，没有写典型 0.1 nA，测量条件也没有写 VR=10 mV。产品页上升时间 9 μs，对得上，测量条件没有写上升时间。手册条件还有 RL=1 kΩ 和 10 to 90%。产品页终端电容写成 4000 pF，对得上手册典型 4 nF，测量条件没有写电容条件。手册条件是 f=10 kHz。产品页峰值 720 nm、光谱范围 190 to 1000 nm、反向电压 5 V、感光面积 10 × 10 mm，对得上。产品页特性第一条句末有句号，手册没有。产品页第二条没有写 *1。产品页正文把 films 写成普通字母，cm 的 2 写成上标。手册把 films 写成 ﬁlms，cm2 的 2 没有写成上标。产品页没有写工作温度和贮存温度。外形图产品页资源名是 KSPDA0171EB.svg，对得上图号。" +
          placeS10043,
      ]),
    ],
  },

  {
    id: "s10625-01ct",
    date: "2017-07",
    companyId: "hamamatsu",
    category: "product",
    title: "S10625-01CT：滨松可无铅回流焊的 COB 硅光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s10625-01ct_kspd1081e.pdf。末页写 Information described in this material is current as of July 2017。最后一行写 Cat. No. KSPD1081E03 Jul. 2017 DN，记为约 2017 年 7 月。索引 newState 是 false，是第 131 行。",
    applications: [],
    technologies: [],
    models: [
      page("S10625-01CT", "2017-07", part("S10625-01CT"), [
        "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。board. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。各条特性之间也是连字符，连字符前后都没有空格。lead-free 中间是连字符。封装尺寸写成 3.2 x 2.7 x 1.1tmm，x 是小写字母，不是 ×，t 没有写成上标，t 和 mm 之间没有空格。感光面积的 × 是 U+00D7，两边有空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：COB type, applicable to lead-free solder reflow。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S10625-01CT is a Si photodiode for visible to near infrared range and is compatible with lead-free solder reflow processes. The small and thin leadless package allows reducing the mount area on a printed circuit board.。可见特性四条，行首是连字符，后面是一个普通空格：COB type、Small package: 3.2 x 2.7 x 1.1<sup>t</sup>mm、Applicable to lead-free solder reflow、Photosensitive area: 1.3 × 1.3 mm。可见特性的封装尺寸仍用小写 x，t 是上标，t 和 mm 之间没有空格。产品页没有写应用栏。下载标 229 KB/PDF。aria-label 写 Si photodiode S10625-01CT。主图 src 写成 k_s10625-01ct_pp_xx.jpg.thumb.252.252.jpg。alt 写 S10625-01CT product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S10625-01CT。",
        "规格表感光面积 1.3 × 1.3 mm，× 是 U+00D7，两边有空格。封装 Glass epoxy。封装类别 Surface mount type。冷却 Non-cooled。反向电压最大 10 V。光谱范围 320 to 1100 nm。峰值 940 nm。光灵敏度典型 0.54 A/W。暗电流最大 10000 pA。上升时间典型 0.5 μs，μ 是 U+03BC。终端电容典型 200 pF。没有截止频率，也没有噪声等效功率。" +
          s10625Measure +
          "光谱图是 svg，data-asset 写成 KSPDB0310EA.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kspdb0310ea.svg，时间戳 1635494711179。外形图 data-asset 写成 KSPDA0207EA.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0207ea.svg，时间戳 1635494547944。" +
          s9674Docs,
        `${indexIntro}这一行是第 131 行，newState 是 false。productName 写 Si photodiode。productExp 写 COB type, applicable to lead-free solder reflow。产品页二级标题也是这一句。thumbAlt 写 S10625-01CT product photo。缩略图文件名是 k_s10625-01ct_pp_xx.jpg。typeNameSort 写成 S10625-0001CT。类型的值和显示都写成 --。感光面积 1.3 × 1.3。光谱范围 320 to 1100。光灵敏度 0.54 A/W。暗电流 10000 pA。上升时间 0.5 μs，μ 是 U+03BC。截止频率是 --。终端电容 200 pF。噪声等效功率是 --。封装 Glass epoxy，封装类别 Surface mount type。冷却 Non-cooled。手册标 229 KB。索引地址 ${index}。下一行是第 132 行，S10783。第 133 行 S10784 是别的前缀，手册都是 s10783_etc_kpin1079e.pdf。`,
        s10625SheetLead +
          "产品页光灵敏度 0.54 A/W，测量条件写 λ=λp，对得上典型值。产品页暗电流只写最大 10000 pA，对得上最大 10 nA，没有写典型 0.01 nA。产品页测量条件写 VR=1 V，对得上。产品页上升时间 0.5 μs，对得上，测量条件没有写上升时间。手册条件写成 RL=1 KΩ，K 是大写，还有 10 to 90%。产品页终端电容只写典型 200 pF，没有写最大 400 pF。手册和产品页的电容条件都是 f=10 kHz。产品页峰值 940 nm、光谱范围 320 to 1100 nm、反向电压 10 V、感光面积 1.3 × 1.3 mm，对得上。产品页封装尺寸用小写 x，可见特性把 t 写成上标，t 和 mm 之间没有空格。手册用 ×，t 没有写成上标，t 和 mm 之间有一个空格。产品页正文和二级标题把 reflow 写成普通字母。手册写成 reﬂow。产品页没有写短路电流、温度系数、工作温度、贮存温度和密封材料。光谱图产品页资源名是 KSPDB0310EA.svg，对得上图号。外形图产品页资源名是 KSPDA0207EA.svg，对得上图号。" +
          placeS10625,
      ]),
    ],
  },

  {
    id: "s10783",
    date: "2025-07",
    companyId: "hamamatsu",
    category: "product",
    title: "S10783：滨松表面贴装高速 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s10783_etc_kpin1079e.pdf。末页写 Information described in this material is current as of July 2025。最后一行写 Cat. No. KPIN1079E04 Jul. 2025 DN，记为约 2025 年 7 月。索引 newState 是 false，是第 132 行。",
    applications: [],
    technologies: [],
    models: [
      page("S10783", "2025-07", part("S10783"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。nm. 和 Features 之间有两个空格。Features 和连字符之间没有空格，连字符后面有一个空格。各条特性之间也是连字符，连字符前面没有空格，后面有一个空格。response: 和 300 之间没有空格。High-speed 中间是连字符。λ 是 U+03BB。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：High-speed detector with plastic package。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S10783 is a high-speed APC (auto power control) detector developed for monitoring laser diodes with a peak wavelength of 660 nm or 780 nm.。可见特性三条，行首是连字符，后面是一个普通空格。第一条写成 High-speed response:，下一行写 300 MHz typ. (λ=650 nm, V<sub>R</sub>=2.5 V), 250 MHz typ. (λ=780 nm, V<sub>R</sub>=2.5 V)。第二条写 High sensitivity: 0.46 A/W typ. (λ=650 nm)。第三条写 Surface mount type。产品页没有写应用栏。下载标 738 KB/PDF。aria-label 写 Si PIN photodiode S10783。主图 src 写成 k_s10783_pp_xx.jpg.thumb.252.252.jpg。alt 写 S10783 product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S10783。",
        "规格表感光面积 φ0.8 mm，φ 是 U+03C6。封装 Plastic。封装类别 --。冷却 Non-cooled。反向电压最大 20 V。光谱范围 330 to 1040 nm。峰值 760 nm。光灵敏度典型 0.52 A/W。暗电流最大 1000 pA。截止频率典型 250 MHz。终端电容典型 4.5 pF。噪声等效功率典型 3.5×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。没有上升时间。" +
          s10783Measure +
          "光谱图是 svg，data-asset 写成 KPINB0355.svg，没有字母后缀。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kpinb0355.svg，时间戳 1739422696934。外形图 data-asset 写成 KPINA0105.svg，没有字母后缀。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kpina0105.svg，时间戳 1739422696970。" +
          s9674Docs,
        `${indexIntro}这一行是第 132 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 High-speed detector with surface-mount plastic package。产品页二级标题写成 High-speed detector with plastic package，没有写 surface-mount。thumbAlt 写 S10783 product photo。缩略图文件名是 k_s10783_pp_xx.jpg。typeNameSort 写成 S10783。类型的值和显示都写成 --。感光面积 φ0.8，φ 是 U+03C6。光谱范围 330 to 1040。光灵敏度 0.52 A/W。暗电流 1000 pA。上升时间是 --。截止频率 250 MHz。终端电容 4.5 pF。噪声等效功率的值写成 3.5×10<sup>-15</sup>，显示写成 W/Hz<sup>1/2</sup>。封装 Plastic。封装类别是 --。冷却 Non-cooled。手册标 738 KB。索引地址 ${index}。下一行是第 133 行，S10784。它是别的前缀，手册仍是 s10783_etc_kpin1079e.pdf。`,
        s10783SheetLead +
          "产品页光灵敏度 0.52 A/W，测量条件写 λ=780 nm，对得上典型值，没有写最小 0.47 A/W。特性写成 0.46 A/W typ. (λ=650 nm)。手册特性写成 λ=660 nm，电特性表的 0.46 A/W 条件也是 λ=660 nm。产品页暗电流只写最大 1000 pA，对得上最大 1.0 nA，没有写典型 0.01 nA。产品页截止频率 250 MHz，测量条件写 λ=780 nm，对得上典型值，没有写最小 125 MHz。特性还写了 300 MHz，条件 λ=650 nm。手册特性也写 λ=650 nm，电特性表的 300 MHz 条件写成 λ=660 nm。产品页终端电容只写典型 4.5 pF，没有写最大 9 pF。产品页噪声等效功率写成 3.5×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，指数和 1/2 都是上标。手册文本层 × 两边有空格，指数和 1/2 都没有写成上标。产品页峰值 760 nm、光谱范围 330 to 1040 nm、反向电压 20 V，对得上。产品页感光面积写成 φ0.8，φ 是 U+03C6。手册结构表写成 ϕ0.8，ϕ 是 U+03D5。外形图写成 ɸ0.8，ɸ 是 U+0278。产品页没有写有效感光面积、功耗、工作温度和贮存温度。光谱图产品页资源名没有 EB。外形图产品页资源名没有 EC。" +
          placeS10783,
      ]),
    ],
  },

  {
    id: "s10784",
    date: "2025-07",
    companyId: "hamamatsu",
    category: "product",
    title: "S10784：滨松带透镜的高速 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册与 S10783 相同，是 s10783_etc_kpin1079e.pdf。末页写 Information described in this material is current as of July 2025。最后一行写 Cat. No. KPIN1079E04 Jul. 2025 DN，记为约 2025 年 7 月。索引 newState 是 false，是第 133 行。",
    applications: [],
    technologies: [],
    models: [
      page("S10784", "2025-07", part("S10784"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。nm. 和 Features 之间有两个空格。Features 和连字符之间没有空格，连字符后面有一个空格。各条特性之间也是连字符，连字符前面没有空格，后面有一个空格。response: 和 300 之间没有空格。High-speed 中间是连字符。灵敏度写成 0.45 A/W Typ.，Typ. 的 T 是大写。透镜写成 φ3 mm，没有写成 φ3.0。φ 是 U+03C6。λ 是 U+03BB。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：High-speed detector with plastic package。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S10784 is a high-speed APC (auto power control) detector developed for monitoring laser diodes with a peak wavelength of 660 nm or 780 nm.。可见特性三条，行首是连字符，后面是一个普通空格。第一条写成 High-speed response:，下一行写 300 MHz typ. (λ=650 nm, V<sub>R</sub>=2.5 V), 250 MHz typ. (λ=780 nm, V<sub>R</sub>=2.5 V)。第二条写 High sensitivity: 0.45 A/W Typ. (λ=650 nm)。第三条写 Plastic package with φ3 mm lens。产品页没有写应用栏。下载标 738 KB/PDF。aria-label 写 Si PIN photodiode S10784。主图 src 写成 k_s10784_pp_xx.jpg.thumb.252.252.jpg。alt 写 S10784 product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S10784。",
        "规格表感光面积 φ3.0 mm，φ 是 U+03C6。封装 Plastic。封装类别 With lens。冷却 Non-cooled。反向电压最大 20 V。光谱范围 340 to 1040 nm。峰值 760 nm。光灵敏度典型 0.51 A/W。暗电流最大 1000 pA。截止频率典型 250 MHz。终端电容典型 4.5 pF。噪声等效功率典型 3.5×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。没有上升时间。" +
          s10784Measure +
          "光谱图是 svg，data-asset 写成 KPINB0355.svg，没有字母后缀。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kpinb0355.svg，时间戳 1739422716110。外形图 data-asset 写成 KPINA0032EC.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kpina0032ec.svg，时间戳 1635494548465。" +
          s4797Docs,
        `${indexIntro}这一行是第 133 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 High-speed detector with plastic package with lens (250 MHz)。产品页二级标题写成 High-speed detector with plastic package，没有写 with lens，也没有写 250 MHz。thumbAlt 写 S10784 product photo。缩略图文件名是 k_s10784_pp_xx.jpg。typeNameSort 写成 S10784。类型的值和显示都写成 --。感光面积 φ3.0，φ 是 U+03C6。光谱范围 340 to 1040。光灵敏度 0.51 A/W。暗电流 1000 pA。上升时间是 --。截止频率 250 MHz。终端电容 4.5 pF。噪声等效功率的值写成 3.5×10<sup>-15</sup>，显示写成 W/Hz<sup>1/2</sup>。封装 Plastic，封装类别 With lens。冷却 Non-cooled。手册标 738 KB。索引地址 ${index}。下一行是第 134 行，S10993-02CT。它用 s10993-02ct_kpic0087e.pdf，是别的前缀。`,
        s10784SheetLead +
          "产品页光灵敏度 0.51 A/W，测量条件写 λ=780 nm，对得上典型值，没有写最小 0.46 A/W。特性写成 0.45 A/W Typ. (λ=650 nm)，Typ. 的 T 是大写。手册特性写成 λ=660 nm，电特性表的 0.45 A/W 条件也是 λ=660 nm。产品页暗电流只写最大 1000 pA，对得上最大 1.0 nA，没有写典型 0.01 nA。产品页截止频率 250 MHz，测量条件写 λ=780 nm，对得上典型值，没有写最小 125 MHz。特性还写了 300 MHz，条件 λ=650 nm。手册特性也写 λ=650 nm，电特性表的 300 MHz 条件写成 λ=660 nm。产品页终端电容只写典型 4.5 pF，没有写最大 9 pF。产品页噪声等效功率写成 3.5×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，指数和 1/2 都是上标。手册文本层 × 两边有空格，指数和 1/2 都没有写成上标。产品页峰值 760 nm、光谱范围 340 to 1040 nm、反向电压 20 V，对得上。产品页感光面积写成 φ3.0，φ 是 U+03C6。手册结构表写成 ϕ3.0，ϕ 是 U+03D5。外形图写成 Lens ɸ3.0，ɸ 是 U+0278。特性写成 φ3 mm，没有小数。产品页没有写有效感光面积、功耗、工作温度和贮存温度。光谱图产品页资源名没有 EB。外形图产品页资源名是 KPINA0032EC.svg，对得上手册图号 KPINA0032EC。" +
          placeS10783,
      ]),
    ],
  },

  {
    id: "s10993-02ct",
    date: "2019-02",
    companyId: "hamamatsu",
    category: "product",
    title: "S10993-02CT：滨松可无铅回流焊的 COB Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s10993-02ct_kpic0087e.pdf。末页写 Information described in this material is current as of February 2019。最后一行写 Cat. No. KPIN1087E03 Feb. 2019 DN，记为约 2019 年 2 月。索引 newState 是 false，是第 134 行。",
    applications: [],
    technologies: [],
    models: [
      page("S10993-02CT", "2019-02", part("S10993-02CT"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。正文起句写成 The S10993-02CT a Si PIN photodiode，02CT 和 a 之间没有 is。board. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。各条特性之间也是连字符，连字符前后都没有空格。lead-free 中间是连字符。封装尺寸写成 3.1 x 1.8 x 0.8tmm，x 是小写字母，不是 ×，t 没有写成上标，t 和 mm 之间没有空格。感光面积的 × 是 U+00D7，两边有空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：COB type, applicable to lead-free solder reflow。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S10993-02CT a Si PIN photodiode for visible to near infrared range and is compatible with lead-free solder reflow processes. The small and thin leadless package allows reducing the mount area on a printed circuit board.。可见特性四条，行首是连字符，后面是一个普通空格：COB type、Small package: 3.1 x 1.8 x 0.8<sup>t</sup>mm、Applicable to lead-free solder reflow、Photosensitive area: 1.06 × 1.06 mm。可见特性的封装尺寸仍用小写 x，t 是上标，t 和 mm 之间没有空格。产品页没有写应用栏。下载标 244 KB/PDF。aria-label 写 Si PIN photodiode S10993-02CT。主图 src 写成 k_s10993-02ct_pp_xx.jpg.thumb.252.252.jpg。alt 写 s10993-02ct 製品写真，型号是小写，后面是日文。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S10993-02CT。",
        "规格表感光面积 1.06 × 1.06 mm，× 是 U+00D7，两边有空格。封装 Glass epoxy。封装类别 Surface mount type。冷却 Non-cooled。反向电压最大 10 V。光谱范围 380 to 1100 nm。峰值 960 nm。光灵敏度典型 0.6 A/W。暗电流最大 1000 pA。截止频率典型 10 MHz。终端电容典型 6 pF。没有上升时间，也没有噪声等效功率。" +
          s10993Measure +
          "光谱图是 svg，data-asset 写成 KPINB0390EA.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kpinb0390ea.svg，时间戳 1635494719826。外形图 data-asset 写成 KPINA0118EA.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kpina0118ea.svg，时间戳 1635494548727。" +
          s9674Docs,
        `${indexIntro}这一行是第 134 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 COB type, applicable to lead-free solder reflow。产品页二级标题也是这一句。thumbAlt 写 s10993-02ct 製品写真。缩略图文件名是 k_s10993-02ct_pp_xx.jpg。typeNameSort 写成 S10993-0002CT。类型的值和显示都写成 --。感光面积 1.06 × 1.06。光谱范围 380 to 1100。光灵敏度 0.6 A/W。暗电流 1000 pA。上升时间是 --。截止频率 10 MHz。终端电容 6 pF。噪声等效功率是 --。封装 Glass epoxy，封装类别 Surface mount type。冷却 Non-cooled。手册标 244 KB。索引地址 ${index}。下一行是第 135 行，S11062-35GT。它用 s10783_etc_kpin1079e.pdf，是别的前缀。`,
        s10993SheetLead +
          "产品页光灵敏度 0.6 A/W，测量条件写 λ=λp，对得上典型值。手册还写了 λ=650 nm，最小 0.41 A/W、典型 0.46 A/W，产品页没有写。产品页暗电流只写最大 1000 pA，对得上最大 1 nA，没有写典型 0.02 nA。产品页测量条件写 VR=2.5 V，对得上。产品页截止频率 10 MHz，对得上典型值，没有写最小 5 MHz。产品页测量条件没有写 λ=650 nm，也没有写 RL=50 Ω 和 -3 dB。手册截止频率条件写了这些。产品页终端电容只写典型 6 pF，没有写最大 12 pF。手册和产品页的电容条件都是 VR=2.5 V, f=1 MHz。产品页峰值 960 nm、光谱范围 380 to 1100 nm、反向电压 10 V、感光面积 1.06 × 1.06 mm，对得上。产品页正文少了 is。手册写成 The S10993-02CT is a。产品页封装尺寸用小写 x，可见特性把 t 写成上标，t 和 mm 之间没有空格。手册用 ×，t 没有写成上标，t 和 mm 之间有一个空格。产品页正文和二级标题把 reflow 写成普通字母。手册写成 reﬂow。产品页没有写短路电流、工作温度、贮存温度和密封材料。光谱图产品页资源名是 KPINB0390EA.svg，对得上图号。外形图产品页资源名是 KPINA0118EA.svg，对得上图号。" +
          placeS10993,
      ]),
    ],
  },

  {
    id: "s11062-35gt",
    date: "2025-07",
    companyId: "hamamatsu",
    category: "product",
    title: "S11062-35GT：滨松无引脚表面贴装高速 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册与 S10783 相同，是 s10783_etc_kpin1079e.pdf。末页写 Information described in this material is current as of July 2025。最后一行写 Cat. No. KPIN1079E04 Jul. 2025 DN，记为约 2025 年 7 月。索引 newState 是 false，是第 135 行。",
    applications: [],
    technologies: [],
    models: [
      page("S11062-35GT", "2025-07", part("S11062-35GT"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。nm. 和 Features 之间有两个空格。Features 和连字符之间没有空格，连字符后面有两个空格。各条特性之间也是连字符，连字符前面没有空格，后面有两个空格。response: 和 300 之间没有空格。High-speed 中间是连字符。灵敏度写成 0.46 A/W typ. (λ=660 nm)。λ 是 U+03BB。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：High-speed detector with plastic package。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S11062-35GT is a photosensor for high-speed APC (automatic power control)，control) 后面是一个不换行空格，U+00A0，再接一个普通空格，然后写 supporting laser diodes with an emission wavelength of 660 nm or 780 nm. It can reduce stray light by shielding the outside of the photosensitive area.。可见特性四条，行首是连字符，后面是一个普通空格。第一条写成 High-speed response:，下一行先是一个 U+3000，再写 300 MHz typ. (λ=650 nm, V<sub>R</sub>=2.5 V), 250 MHz typ. (λ=780 nm, V<sub>R</sub>=2.5 V)。第二条写 High sensitivity: 0.46 A/W typ. (λ=660 nm)。第三条写 Surface mount type，后面是一个不换行空格，U+00A0，再写 leadless package。第四条写 Lead-free reflow soldering。产品页没有写应用栏。下载标 738 KB/PDF。aria-label 写 Si PIN photodiode S11062-35GT。主图 src 写成 k_s11062-35gt_pp_xx.jpg.thumb.252.252.jpg。alt 写 S11062-35GT，没有写 product photo。没有图注。相关产品轮播列出 Si PIN photodiode S10783 和 Si PIN photodiode S10784。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。" +
          "一级标题写 S11062-35GT。",
        "规格表感光面积 φ0.79 mm，φ 是 U+03C6。封装 Glass epoxy。封装类别 Surface mount type。冷却 Non-cooled。反向电压最大 20 V。光谱范围 330 to 1000 nm。峰值 760 nm。光灵敏度典型 0.52 A/W。暗电流最大 1000 pA。截止频率典型 250 MHz。终端电容典型 4.5 pF。噪声等效功率典型 3.5×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。没有上升时间。" +
          s11062Measure +
          "光谱图是 svg，data-asset 写成 KPINB0355.svg，没有字母后缀。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kpinb0355.svg，时间戳 1739423885849。外形图 data-asset 写成 KPINA0130.svg，没有字母后缀。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kpina0130.svg，时间戳 1739423885939。" +
          s9674Docs,
        `${indexIntro}这一行是第 135 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 High-speed detector with surface-mount plastic package。产品页二级标题写成 High-speed detector with plastic package，没有写 surface-mount。thumbAlt 写 S11062-35GT，没有写 product photo。缩略图文件名是 k_s11062-35gt_pp_xx.jpg。typeNameSort 写成 S11062-0035GT。类型的值和显示都写成 --。感光面积 φ0.79，φ 是 U+03C6。光谱范围 330 to 1000。光灵敏度 0.52 A/W。暗电流 1000 pA。上升时间是 --。截止频率 250 MHz。终端电容 4.5 pF。噪声等效功率的值写成 3.5×10<sup>-15</sup>，显示写成 W/Hz<sup>1/2</sup>。封装 Glass epoxy，封装类别 Surface mount type。冷却 Non-cooled。手册标 738 KB。索引地址 ${index}。下一行是第 136 行，S11141-10。它用 s11141-10_s11142-10_kspd1083e.pdf，是别的前缀。`,
        s11062SheetLead +
          "产品页光灵敏度 0.52 A/W，测量条件写 λ=780 nm，对得上典型值，没有写最小 0.47 A/W。特性写成 0.46 A/W typ. (λ=660 nm)，对得上手册特性。产品页暗电流只写最大 1000 pA，对得上最大 1.0 nA，没有写典型 0.01 nA。产品页截止频率 250 MHz，测量条件写 λ=780 nm，对得上典型值，没有写最小 125 MHz。特性还写了 300 MHz，条件 λ=650 nm。手册特性也写 λ=650 nm，电特性表的 300 MHz 条件写成 λ=660 nm。产品页终端电容只写典型 4.5 pF，没有写最大 9 pF。产品页噪声等效功率写成 3.5×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，指数和 1/2 都是上标。手册文本层 × 两边有空格，指数和 1/2 都没有写成上标。产品页峰值 760 nm、光谱范围 330 to 1000 nm、反向电压 20 V，对得上。产品页感光面积写成 φ0.79，φ 是 U+03C6。手册结构表写成 ϕ0.79，ϕ 是 U+03D5。外形图写成 ɸ0.79，ɸ 是 U+0278。产品页二级标题写 plastic package。规格表封装写 Glass epoxy。手册结构表也写 Glass epoxy。产品页正文写 photosensor 和 automatic power control。name=\"description\" 写 high-speed APC (auto power control) detector。产品页没有写有效感光面积、功耗、工作温度和贮存温度。光谱图产品页资源名没有 EB。外形图产品页资源名没有 EA。" +
          placeS10783,
      ]),
    ],
  },

  {
    id: "s11141-10",
    date: "2014-11",
    companyId: "hamamatsu",
    category: "product",
    title: "S11141-10：滨松扫描电镜用电子束探测 Si 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s11141-10_s11142-10_kspd1083e.pdf。末页写 Information described in this material is current as of November, 2014。最后一行写 Cat. No. KSPD1083E01 Nov. 2014 DN，记为约 2014 年 11 月。索引 newState 是 false，是第 136 行。",
    applications: [],
    technologies: [],
    models: [
      page("S11141-10", "2014-11", "https://www.hamamatsu.com/us/en/product/optical-sensors/electron_ion-sensor/photodiode-for-electron-beam-detection/S11141-10.html", [
        "产品页没有写发布日期。索引 detailUrl 仍写硅光电二极管路径，打开后以 302 跳到 https://www.hamamatsu.com/us/en/product/optical-sensors/electron_ion-sensor/photodiode-for-electron-beam-detection/S11141-10.html 。这一页用跳转后的产品页。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes,Photodiodes for electron beam detection，逗号后面没有空格，末尾没有空格。name=\"description\" 和 og:description 是同一句，从 Features 起句，没有产品说明句。Features 和连字符之间没有空格，连字符后面也没有空格。各条特性之间也是连字符，连字符前后都没有空格。原文把两个不换行空格写成 &amp;nbsp&amp;nbsp，没有分号。解析后 times 后面是字面的 &nbsp&nbsp。72 和 % 之间有一个空格。electronenergy 中间没有空格。感光面积的 × 是 U+00D7。φ 是 U+03C6。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：High sensitivity, direct detection of low energy (1 keV or more) electron beams。二级标题下面是一个只含不换行空格的 p，U+00A0，然后直接是特性段，没有另写正文。特性段以粗体 Features 开头，后面是 br。可见特性的行首是连字符，后面是一个普通空格。第二条写成 High gain: 300 times，下一行先是两个 U+00A0，再接一个普通空格，然后写 high detection efficiency: 72 % (incident electronenergy: 1.5 keV)。第三条写 Large photosensitive area size: 10 × 10 mm。第四条写 φ2.0 mm hole in center of photosensitive area。产品页没有写应用栏。下载标 461 KB/PDF。aria-label 写 Si photodiode S11141-10。主图 src 写成 k_s11141-10_pp_xx.jpg.thumb.252.252.jpg。alt 写 Si photodiode product photo。没有图注。锚点多一项 Notice。Notice 正文写 The chip of this product is not sealed and is exposed. 下一行写 Parts such as electrodes on the chip are not protected by an enclosure or window and so require especially strict care during handling compared to ordinary products. 再下一行写 Before using this product, always read “Precautions / Unsealed products” described below.。引号是弯引号，“ 是 U+201C，” 是 U+201D。这段后面多一个 </p>。相关产品轮播列出 Si photodiode S11142-10，链接走 electron_ion-sensor 路径。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。" +
          "一级标题写 S11141-10。",
        "规格表感光面积 10 × 10 mm，× 是 U+00D7，两边有空格。元素数 1。封装 Ceramic。封装类别 Unsealed。没有冷却这一行。入射电子能量范围典型 1 to 30 keV。电子倍增增益典型 300。反向电压最大 20 V。暗电流最大 60000 pA。截止频率典型 2.5 MHz。终端电容典型 450 pF。没有光谱范围，没有峰值，没有光灵敏度，没有上升时间，也没有噪声等效功率。" +
          s11141Measure +
          "产品页没有光谱图。外形图是 svg，data-asset 写成 KSPDA0187EA.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0187ea.svg，时间戳 1635494648538。" +
          s11141Docs,
        `${indexIntro}这一行是第 136 行，newState 是 false。productName 写 Si photodiode。productExp 写 High sensitivity, direct detection of low energy (1 keV or more) electron beams。产品页二级标题也是这一句。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s11141-10_pp_xx.jpg。typeNameSort 写成 S11141-0010。类型的值写成 For electron beam，显示写成 For electron beam detection。感光面积 10 × 10，× 是 U+00D7。光谱范围是 --。光灵敏度是 --。暗电流 60000 pA。上升时间是 --。截止频率 2.5 MHz。终端电容 450 pF。噪声等效功率是 --。封装 Ceramic，封装类别 Unsealed。冷却 Non-cooled。手册标 461 KB。索引地址 ${index}。下一行是第 137 行，S11142-10。它用同一份 s11141-10_s11142-10_kspd1083e.pdf，是别的前缀。`,
        s11141SheetLead +
          "产品页入射电子能量范围写成典型 1 to 30 keV。手册这一行最小 1 keV、最大 30 keV，典型是横线。产品页电子倍增增益 300，对得上典型值。产品页暗电流只写最大 60000 pA，对得上 VR=5 V 的最大 60 nA，没有写典型 5 nA，也没有写 VR=10 mV 的 0.5 nA 和 3 nA。产品页测量条件只写 Ta=25 ℃ 和 VR=5 V。产品页截止频率 2.5 MHz，对得上 VR=5 V 的典型值，没有写 VR=0 V 的 0.4 MHz。手册截止频率条件还写了 RL=50 Ω、λ=400 nm 和 -3 dB。产品页终端电容只写典型 450 pF，对得上 VR=5 V 的典型值，没有写最大 680 pF，也没有写 VR=0 V 的 1700 pF 和 2500 pF。手册电容条件写了 f=10 kHz。产品页反向电压 20 V、感光面积 10 × 10 mm、元素数 1、封装 Ceramic、封装类别 Unsealed，对得上。产品页特性写 photosensitive area 和 φ2.0，φ 是 U+03C6。手册特性写 active area 和 ϕ2.0，ϕ 是 U+03D5。产品页把 efficiency 写成普通字母，并把 electron energy 写成 electronenergy。手册写成 efﬁ ciency，并把 electron energy 在行末拆开。产品页没有写输出电流、工作温度、贮存温度和窗材料。产品页规格表没有冷却行，索引写 Non-cooled。外形图产品页资源名是 KSPDA0187EA.svg，对得上图号。" +
          placeS11141,
      ]),
    ],
  },

  {
    id: "s11142-10",
    date: "2014-11",
    companyId: "hamamatsu",
    category: "product",
    title: "S11142-10：滨松四元电子束探测 Si 光电二极管阵列",
    summary:
      "产品页没有写发布日期。手册与 S11141-10 相同，是 s11141-10_s11142-10_kspd1083e.pdf。末页写 Information described in this material is current as of November, 2014。最后一行写 Cat. No. KSPD1083E01 Nov. 2014 DN，记为约 2014 年 11 月。索引 newState 是 false，是第 137 行。",
    applications: [],
    technologies: [],
    models: [
      page("S11142-10", "2014-11", "https://www.hamamatsu.com/us/en/product/optical-sensors/electron_ion-sensor/photodiode-for-electron-beam-detection/S11142-10.html", [
        "产品页没有写发布日期。索引 detailUrl 仍写硅光电二极管路径，GET 打开后以 302 跳到 https://www.hamamatsu.com/us/en/product/optical-sensors/electron_ion-sensor/photodiode-for-electron-beam-detection/S11142-10.html 。这一页用跳转后的产品页。导语写 Si photodiode array。页面标题和 og:title 写成 Si photodiode S11142-10，没有写 array，型号和竖线之间有一个空格。keywords 写 Si photodiodes,Photodiodes for electron beam detection，逗号后面没有空格，末尾没有空格。name=\"description\" 和 og:description 是同一句，从 Features 起句，没有产品说明句。Features 和连字符之间没有空格，连字符后面也没有空格。各条特性之间也是连字符，连字符前后都没有空格。原文把两个不换行空格写成 &amp;nbsp&amp;nbsp，没有分号。解析后 times 后面是字面的 &nbsp&nbsp。72 和 % 之间有一个空格。electronenergy 中间没有空格。感光面积的 × 是 U+00D7。φ 是 U+03C6。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：High sensitivity, direct detection of low energy (1 keV or more) electron beams。二级标题下面是一个只含不换行空格的 p，U+00A0，然后直接是特性段，没有另写正文。特性段以粗体 Features 开头，后面是 br。可见特性的行首是连字符，后面是一个普通空格。第二条写成 High gain: 300 times，下一行先是两个 U+00A0，再接一个普通空格，然后写 high detection efficiency: 72 % (incident electronenergy: 1.5 keV)。第三条写 Large photosensitive area size: 14 × 14 mm。第四条写 φ2.0 mm hole in center of photosensitive area。第五条写 4-element photodiode。产品页没有写应用栏。下载标 461 KB/PDF。aria-label 写 Si photodiode S11142-10，没有写 array。主图 src 写成 k_s11142-10_pp_xx.jpg.thumb.252.252.jpg。alt 写 S11142-10 product photo。没有图注。锚点多一项 Notice。Notice 正文写 The chip of this product is not sealed and is exposed. 下一行写 Parts such as electrodes on the chip are not protected by an enclosure or window and so require especially strict care during handling compared to ordinary products. 再下一行写 Before using this product, always read “Precautions / Unsealed products” described below.。引号是弯引号，“ 是 U+201C，” 是 U+201D。这段后面多一个 </p>。相关产品轮播列出 Si photodiode S11141-10，链接走 electron_ion-sensor 路径。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。" +
          "一级标题写 S11142-10。",
        "规格表感光面积 14 × 14 mm，× 是 U+00D7，两边有空格。元素数 4。封装 Ceramic。封装类别 Unsealed。没有冷却这一行。入射电子能量范围典型 1 to 30 keV。电子倍增增益典型 300。反向电压最大 20 V。暗电流最大 60000 pA。截止频率典型 5 MHz。终端电容典型 200 pF。没有光谱范围，没有峰值，没有光灵敏度，没有上升时间，也没有噪声等效功率。" +
          s11141Measure +
          "产品页没有光谱图。外形图是 svg，data-asset 写成 KSPDA0188EA.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0188ea.svg，时间戳 1635494648295。" +
          s11141Docs,
        `${indexIntro}这一行是第 137 行，newState 是 false。productName 写 Si photodiode array。productExp 写 High sensitivity, direct detection of low energy (1 keV or more) electron beams。产品页二级标题也是这一句。产品页导语也写 Si photodiode array。thumbAlt 写 S11142-10 product photo。缩略图文件名是 k_s11142-10_pp_xx.jpg。typeNameSort 写成 S11142-0010。类型的值写成 For electron beam，显示写成 For electron beam detection。感光面积 14 × 14，× 是 U+00D7。光谱范围是 --。光灵敏度是 --。暗电流 60000 pA。上升时间是 --。截止频率 5 MHz。终端电容 200 pF。噪声等效功率是 --。封装 Ceramic，封装类别 Unsealed。冷却 Non-cooled。手册标 461 KB。索引地址 ${index}。下一行是第 138 行，S12109-32。它用 s12109-32_kpin1097e.pdf，是别的前缀。`,
        s11142SheetLead +
          "产品页入射电子能量范围写成典型 1 to 30 keV。手册这一行最小 1 keV、最大 30 keV，典型是横线。产品页电子倍增增益 300，对得上典型值。产品页暗电流只写最大 60000 pA，对得上 VR=5 V 的最大 60 nA，没有写典型 3 nA，也没有写 VR=10 mV 的 0.2 nA 和 1.2 nA。产品页测量条件只写 Ta=25 ℃ 和 VR=5 V。产品页截止频率 5 MHz，对得上 VR=5 V 的典型值，没有写 VR=0 V 的 0.8 MHz。手册截止频率条件还写了 RL=50 Ω、λ=400 nm 和 -3 dB。产品页终端电容只写典型 200 pF，对得上 VR=5 V 的典型值，没有写最大 300 pF，也没有写 VR=0 V 的 800 pF 和 1200 pF。手册电容条件写了 f=10 kHz。手册电特性按每个元素计，产品页没有写 Per 1 element。产品页反向电压 20 V、感光面积 14 × 14 mm、元素数 4、封装 Ceramic、封装类别 Unsealed，对得上。产品页特性写 photosensitive area 和 φ2.0，φ 是 U+03C6。手册特性写 active area，并另写每通道 6.925 × 6.925 mm。产品页把 efficiency 写成普通字母，并把 electron energy 写成 electronenergy。手册写成 efﬁ ciency，并把 electron energy 在行末拆开。产品页导语写 Si photodiode array。页面标题写 Si photodiode，没有写 array。产品页没有写输出电流、工作温度、贮存温度和窗材料。产品页规格表没有冷却行，索引写 Non-cooled。外形图产品页资源名是 KSPDA0188EA.svg，对得上图号。" +
          placeS11141,
      ]),
    ],
  },

  {
    id: "s12109-32",
    date: "2023-06",
    companyId: "hamamatsu",
    category: "product",
    title: "S12109-32：滨松多模光纤插座型 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s12109-32_kpin1097e.pdf。末页写 The content of this document is current as of June 2023。最后一行写 Cat. No. KPIN1097E01 Jun. 2023 DN，记为约 2023 年 6 月。索引 newState 是 false，是第 138 行。",
    applications: [],
    technologies: [],
    models: [
      page("S12109-32", "2023-06", part("S12109-32"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。页面没有 name=\"description\"。og:description 是空的。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Multimode optical fiber compatible, receptacle type。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 This high-speed photosensor was developed for optical fiber communication in the 0.85 µm band. This receptacle type Si PIN photodiode is compatible with GI-50 multimode optical fiber.。µm 的 µ 是 U+00B5。正文后面有 br。可见特性两条，行首是连字符，后面是一个普通空格：High-speed response: 1 GHz typ.、GI-50 multimode optical fiber compatible。产品页没有写应用栏。下载标 198 KB/PDF。aria-label 写 Si PIN photodiode S12109-32。主图 src 写成 k_s12109-32_pp_xx.jpg.thumb.252.252.jpg。alt 写 S12109-32 product photo。没有图注。相关产品轮播列出 Si PIN photodiode S5973 和 Si PIN photodiode S5973-01。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。" +
          "一级标题写 S12109-32。",
        "规格表感光面积写成 -。封装 Metal。封装类别 Receptacle with FC panel。冷却 Non-cooled。反向电压最大 20 V。光谱范围 320 to 1000 nm。峰值 760 nm。光灵敏度典型 0.42 A/W。暗电流最大 100 pA。截止频率典型 1000 MHz。终端电容典型 1.6 pF。噪声等效功率写成 --。没有上升时间。" +
          s12109Measure +
          "产品页没有光谱图。外形图是 svg，data-asset 写成 KPINA0129EA.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kpina0129ea.svg，时间戳 1739422813446。" +
          s4797Docs,
        `${indexIntro}这一行是第 138 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Multimode optical fiber compatible, receptacle type。产品页二级标题也是这一句。thumbAlt 写 S12109-32 product photo。缩略图文件名是 k_s12109-32_pp_xx.jpg。typeNameSort 写成 S12109-0032。类型的值和显示都写成 --。感光面积的值和显示都写成 -。光谱范围 320 to 1000。光灵敏度 0.42 A/W。暗电流 100 pA。上升时间是 --。截止频率 1000 MHz。终端电容 1.6 pF。噪声等效功率是 --。封装 Metal。封装类别的值写成 Receptacle<br>with FC，显示写成 Receptacle<br>with FC panel。冷却 Non-cooled。手册标 198 KB。索引地址 ${index}。下一行是第 139 行，S12271。它用 s12271_kpin1085e.pdf，是别的前缀。`,
        s12109SheetLead +
          "产品页光灵敏度 0.42 A/W，测量条件写 λ=850 nm，对得上典型值，没有写最小 0.25 A/W。手册光灵敏度条件还写了 VR=3.3 V，并注明使用 GI-50 多模光纤。产品页暗电流只写最大 100 pA，对得上最大 100 pA，没有写典型 1 pA。手册暗电流条件写 Dark state, VR=3.3 V。产品页截止频率写成 1000 MHz。特性写成 1 GHz typ.。手册截止频率典型 1 GHz，条件还写了 RL=50 Ω、λ=850 nm 和 -3 dB。产品页测量条件没有写这些。产品页终端电容 1.6 pF，对得上典型值。手册电容条件还写了 Case: GND。产品页峰值 760 nm、光谱范围 320 to 1000 nm、反向电压 20 V、封装 Metal，对得上。产品页感光面积写成 -。手册没有感光面积这一行。产品页截止频率用 MHz，手册和特性用 GHz。产品页没有写工作温度和贮存温度。外形图产品页资源名是 KPINA0129EA.svg，对得上图号。" +
          placeS12109,
      ]),
    ],
  },

  {
    id: "s12271",
    date: "2015-10",
    companyId: "hamamatsu",
    category: "product",
    title: "S12271：滨松大面积高速紫外至近红外 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s12271_kpin1085e.pdf。末页写 Information described in this material is current as of October, 2015。最后一行写 Cat. No. KPIN1085E03 Oct. 2015 DN，记为约 2015 年 10 月。索引 newState 是 false，是第 139 行。",
    applications: [],
    technologies: [],
    models: [
      page("S12271", "2015-10", part("S12271"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。thelight 中间没有空格。powermeters 中间没有空格。meters. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。各条特性之间也是连字符，连字符前后都没有空格。description 里的 VR 没有写成下标。φ 是 U+03C6。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Large area, high-speed PIN photodiode for UV to near IR photometry。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S12271 is a high-speed Si PIN photodiode having a large photosensitive area of φ4.1 mm. Using quartz glass as the light input window, this photodiode delivers high sensitivity extending to the UV region and is suitable for optical power meters.。可见正文 the light 和 power meters 中间都有空格。特性段前面是 br。Features 是粗体，后面是 br。可见特性四条，行首是连字符，后面是一个普通空格：Quartz glass window、High UV sensitivity、Large photosensitive area: φ4.1 mm、High-speed response: 60 MHz (V<sub>R</sub>=100 V)。产品页没有写应用栏。下载标 315 KB/PDF。aria-label 写 Si PIN photodiode S12271。主图 src 写成 k_s12271_pp_xx.jpg.thumb.252.252.jpg。alt 写 S12271 product photo。没有图注。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。" +
          "一级标题写 S12271。",
        "规格表感光面积 φ4.1 mm，φ 是 U+03C6。封装 Metal。封装类别 TO-8。冷却 Non-cooled。反向电压最大 120 V。光谱范围 190 to 1100 nm。峰值 960 nm。光灵敏度典型 0.5 A/W。暗电流最大 30000 pA。截止频率典型 60 MHz。终端电容典型 10 pF。噪声等效功率典型 1.5×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。没有上升时间。" +
          s12271Measure +
          "光谱图是 jpg，data-asset 写成 k_s12271_sr_xx,0.jpg，文件名里有逗号。目录名是 03_02_Characteristic Chart，Chart 前面有一个空格。coreimg 文件名写成 k-s12271-sr-xx%2C0.jpeg，下划线换成连字符，逗号写成 %2C，时间戳 1635494145682。光谱图没有 alt。外形图 data-asset 写成 KPINA0114EA.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kpina0114ea.svg，时间戳 1635494550538。" +
          s4797Docs,
        `${indexIntro}这一行是第 139 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Large area, high-speed PIN photodiode for UV to near IR photometry。产品页二级标题也是这一句。thumbAlt 写 S12271 product photo。缩略图文件名是 k_s12271_pp_xx.jpg。typeNameSort 写成 S12271。类型的值和显示都写成 --。感光面积 φ4.1，φ 是 U+03C6。光谱范围 190 to 1100。光灵敏度 0.5 A/W。暗电流 30000 pA。上升时间是 --。截止频率 60 MHz。终端电容 10 pF。噪声等效功率的值写成 1.5×10<sup>-14</sup>，显示写成 W/Hz<sup>1/2</sup>。封装 Metal，封装类别 TO-8。冷却 Non-cooled。手册标 315 KB。索引地址 ${index}。下一行是第 140 行，S12497。它的 productExp 写 A scintillator can be mounted directly on the chip.photosensitive area: 9.5 x 9.5 mm，是别的前缀。`,
        s12271SheetLead +
          "产品页光灵敏度 0.5 A/W，测量条件写 λ=960 nm，对得上 λ=λp 的典型值，没有写最小 0.4 A/W。手册还写了 λ=200 nm，最小 0.08 A/W、典型 0.10 A/W，产品页没有写。产品页暗电流只写最大 30000 pA，对得上最大 30 nA，没有写典型 0.1 nA。产品页测量条件写 VR=100 V，对得上。产品页截止频率 60 MHz，对得上典型值。手册截止频率条件还写了 RL=50 Ω 和 -3 dB。产品页测量条件没有写这些。产品页终端电容只写典型 10 pF，没有写最大 20 pF。手册和产品页的电容条件都是 VR=100 V, f=1 MHz。产品页噪声等效功率写成 1.5×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，指数和 1/2 都是上标。手册文本层 × 两边有空格，指数和 1/2 都没有写成上标。手册噪声等效功率条件写 λ=λp, VR=100 V。产品页测量条件也写 λ=λp。产品页峰值 960 nm、光谱范围 190 to 1100 nm、反向电压 120 V、感光面积 φ4.1 mm，对得上。产品页封装写 Metal。手册结构表封装写 TO-8。产品页封装类别写 TO-8。产品页正文 the light 和 power meters 中间有空格。name=\"description\" 写成 thelight 和 powermeters。产品页特性把 VR 写成下标。手册特性写成 VR=100 V，没有下标。产品页没有写有效感光面积、功耗、工作温度、贮存温度和 200 nm 光灵敏度。光谱图产品页用 jpg，没有写成手册图号。外形图产品页资源名是 KPINA0114EA.svg，对得上图号。" +
          placeS12271,
      ]),
    ],
  },

  {
    id: "s12497",
    date: "2020-03",
    companyId: "hamamatsu",
    category: "product",
    title: "S12497：滨松可直接贴闪烁体的背照硅光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s12497_s12498_kspd1085e.pdf。末页写 Information described in this material is current as of March, 2020。最后一行写 Cat. No. KSPD1085E02 Mar. 2020 DN，记为约 2020 年 3 月。索引 newState 是 false，是第 140 行。",
    applications: [],
    technologies: [],
    models: [
      page("S12497", "2020-03", part("S12497"), [
        "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes,Si photodiodes，逗号后面没有空格，同一词写了两次，末尾没有空格。name=\"description\" 和 og:description 是同一句。photodiode. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面有一个空格。range 和冒号之间有一个空格。nm 和后面的连字符之间没有空格，连字符后面也没有空格。mm 和后面的连字符之间没有空格，连字符后面也没有空格。× 是 U+00D7。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：A scintillator can be mounted directly on the chip.。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S12497 is a Si photodiode suitable for non-destructive inspection of baggage and the like and general industrial measurement. As it is a back-illuminated photodiode, photosensitive area does not have wires, and therefore a scintillator can be mounted directly on the photodiode.。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。第一条写 Spectral response range : 400 to 1100 nm，range 和冒号之间有一个空格。第二条和第三条写在同一行：Photosensitive area: 9.5 × 9.5 mm - Easy scintillator mounting，mm 后面是一个空格，再是连字符，再是一个空格。产品页没有写应用栏。下载标 345 KB/PDF。aria-label 写 Si photodiode S12497。主图 src 写成 k_s12497_pp_xx.jpg.thumb.252.252.jpg。alt 写 S12497 product photo。没有图注。锚点多一项 Notice。Notice 正文写 The chip of this product is not sealed and is exposed. 下一行写 Parts such as electrodes on the chip are not protected by an enclosure or window and so require especially strict care during handling compared to ordinary products. 再下一行写 Before using this product, always read “Precautions / Unsealed products” described below.。引号是弯引号，“ 是 U+201C，” 是 U+201D。这段后面多一个 </p>。相关产品轮播列出 Si photodiode S12498。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。" +
          "一级标题写 S12497。",
        "规格表感光面积 9.5 × 9.5 mm，× 是 U+00D7，两边有空格。封装 Glass epoxy。封装类别 Unsealed。冷却 Non-cooled。反向电压最大 10 V。光谱范围 400 to 1100 nm。峰值 920 nm。光灵敏度典型 0.57 A/W。暗电流最大 200 pA。上升时间典型 15 μs，μ 是 U+03BC。终端电容典型 950 pF。没有截止频率，也没有噪声等效功率。" +
          s12497Measure +
          "光谱图是 svg，data-asset 写成 KSPDB0360EA.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kspdb0360ea.svg，时间戳 1635494719048。光谱图没有 alt。外形图 data-asset 写成 KSPDA0212EA.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0212ea.svg，时间戳 1635494587128。" +
          s12497Docs,
        `${indexIntro}这一行是第 140 行，newState 是 false。productName 写 Si photodiode。productExp 写 A scintillator can be mounted directly on the chip.photosensitive area: 9.5 x 9.5 mm，chip. 和 photosensitive 之间没有空格，x 是小写字母，不是 ×。产品页二级标题只写到 chip.，没有写感光面积。thumbAlt 写 S12497 product photo。缩略图文件名是 k_s12497_pp_xx.jpg。typeNameSort 写成 S12497。类型的值和显示都写成 --。感光面积 9.5 × 9.5，× 是 U+00D7。光谱范围 400 to 1100。光灵敏度 0.57 A/W。暗电流 200 pA。上升时间 15 μs，μ 是 U+03BC。截止频率是 --。终端电容 950 pF。噪声等效功率是 --。封装的值写成 Glass，显示写成 Glass epoxy。封装类别 Unsealed。冷却 Non-cooled。手册标 345 KB。索引地址 ${index}。下一行是第 141 行，S12498。它用同一份 s12497_s12498_kspd1085e.pdf，是别的前缀。`,
        s12497SheetLead +
          "产品页光灵敏度 0.57 A/W，测量条件写 λ=920 nm，对得上典型值，没有写最小 0.52 A/W。手册还写了 λ=540 nm，最小 0.32 A/W、典型 0.36 A/W，产品页没有写。产品页暗电流只写最大 200 pA，对得上，没有写典型 50 pA。产品页测量条件写 VR=10 mV，对得上。产品页上升时间 15 μs，μ 是 U+03BC，对得上典型值。手册单位写成 µs，µ 是 U+00B5。手册上升时间条件还写了 RL=1 kΩ、10 to 90% 和 λ=658 nm。产品页测量条件没有写上升时间。产品页终端电容只写典型 950 pF，没有写最小 750 pF 和最大 1150 pF。手册和产品页的电容条件都是 VR=0 V, f=10 kHz。产品页峰值 920 nm、反向电压 10 V、感光面积 9.5 × 9.5 mm，对得上。产品页光谱范围写成 400 to 1100 nm。手册光谱范围最小 400 nm、最大 1100 nm，典型是横线。产品页封装写 Glass epoxy。手册结构表封装写 PWB with pins。产品页封装类别写 Unsealed。手册窗材料写 None。产品页正文写 The S12497 is 和 it is a back-illuminated photodiode。手册写成 The S12497 and S12498 are 和 they are back-illuminated photodiodes。产品页二级标题只写副题。索引 productExp 把副题和感光面积接上，中间没有空格，并把 × 写成小写 x。产品页可见特性把感光面积和 Easy scintillator mounting 写在同一行。产品页没有写短路电流、工作温度、贮存温度和窗材料。光谱图产品页资源名是 KSPDB0360EA.svg，对得上图号。外形图产品页资源名是 KSPDA0212EA.svg，对得上图号。" +
          placeS12497,
      ]),
    ],
  },

  {
    id: "s12498",
    date: "2020-03",
    companyId: "hamamatsu",
    category: "product",
    title: "S12498：滨松可直接贴闪烁体的小面积背照硅光电二极管",
    summary:
      "产品页没有写发布日期。手册与 S12497 相同，是 s12497_s12498_kspd1085e.pdf。末页写 Information described in this material is current as of March, 2020。最后一行写 Cat. No. KSPD1085E02 Mar. 2020 DN，记为约 2020 年 3 月。索引 newState 是 false，是第 141 行。",
    applications: [],
    technologies: [],
    models: [
      page("S12498", "2020-03", part("S12498"), [
        "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes,Si photodiodes，逗号后面没有空格，同一词写了两次，末尾没有空格。name=\"description\" 和 og:description 是同一句。photodiode. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面有一个空格。range 和冒号之间有一个空格。nm 和后面的连字符之间没有空格，连字符后面也没有空格。mm 和后面的连字符之间没有空格，连字符后面也没有空格。× 是 U+00D7。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：A scintillator can be mounted directly on the chip.。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S12498 is a Si photodiode suitable for non-destructive inspection of baggage and the like and general industrial measurement. As it is a back-illuminated photodiode, photosensitive area does not have wires, and therefore a scintillator can be mounted directly on the photodiode.。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。第一条写 Spectral response range : 400 to 1100 nm，range 和冒号之间有一个空格。第二条和第三条写在同一行：Photosensitive area: 6.0 × 6.0 mm - Easy scintillator mounting，mm 后面是一个空格，再是连字符，再是一个空格。产品页没有写应用栏。下载标 345 KB/PDF。aria-label 写 Si photodiode S12498。主图 src 写成 k_s12498_pp_xx.jpg.thumb.252.252.jpg。alt 写 S12498 product photo。没有图注。锚点多一项 Notice。Notice 正文写 The chip of this product is not sealed and is exposed. 下一行写 Parts such as electrodes on the chip are not protected by an enclosure or window and so require especially strict care during handling compared to ordinary products. 再下一行写 Before using this product, always read “Precautions / Unsealed products” described below.。引号是弯引号，“ 是 U+201C，” 是 U+201D。这段后面多一个 </p>。相关产品轮播列出 Si photodiode S12497。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。" +
          "一级标题写 S12498。",
        "规格表感光面积 6.0 × 6.0 mm，× 是 U+00D7，两边有空格。封装 Glass epoxy。封装类别 Unsealed。冷却 Non-cooled。反向电压最大 10 V。光谱范围 400 to 1100 nm。峰值 920 nm。光灵敏度典型 0.57 A/W。暗电流最大 150 pA。上升时间典型 15 μs，μ 是 U+03BC。终端电容典型 380 pF。没有截止频率，也没有噪声等效功率。" +
          s12497Measure +
          "光谱图是 svg，data-asset 写成 KSPDB0360EA.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kspdb0360ea.svg，时间戳 1635494719048。光谱图没有 alt。外形图 data-asset 写成 KSPDA0213EA.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0213ea.svg，时间戳 1635494587387。" +
          s12497Docs,
        `${indexIntro}这一行是第 141 行，newState 是 false。productName 写 Si photodiode。productExp 写 A scintillator can be mounted directly on the chip.photosensitive area: 6.0 x 6.0 mm，chip. 和 photosensitive 之间没有空格，x 是小写字母，不是 ×。产品页二级标题只写到 chip.，没有写感光面积。thumbAlt 写 S12498 product photo。缩略图文件名是 k_s12498_pp_xx.jpg。typeNameSort 写成 S12498。类型的值和显示都写成 --。感光面积 6.0 × 6.0，× 是 U+00D7。光谱范围 400 to 1100。光灵敏度 0.57 A/W。暗电流 150 pA。上升时间 15 μs，μ 是 U+03BC。截止频率是 --。终端电容 380 pF。噪声等效功率是 --。封装的值写成 Glass，显示写成 Glass epoxy。封装类别 Unsealed。冷却 Non-cooled。手册标 345 KB。索引地址 ${index}。下一行是第 142 行，S12698。它用 s12698_series_kspd1084e.pdf，是别的前缀。`,
        s12498SheetLead +
          "产品页光灵敏度 0.57 A/W，测量条件写 λ=920 nm，对得上典型值，没有写最小 0.52 A/W。手册还写了 λ=540 nm，最小 0.32 A/W、典型 0.36 A/W，产品页没有写。产品页暗电流只写最大 150 pA，对得上，没有写典型 10 pA。产品页测量条件写 VR=10 mV，对得上。产品页上升时间 15 μs，μ 是 U+03BC，对得上典型值。手册单位写成 µs，µ 是 U+00B5。手册上升时间条件还写了 RL=1 kΩ、10 to 90% 和 λ=658 nm。产品页测量条件没有写上升时间。产品页终端电容只写典型 380 pF，没有写最小 330 pF 和最大 430 pF。手册和产品页的电容条件都是 VR=0 V, f=10 kHz。产品页峰值 920 nm、反向电压 10 V、感光面积 6.0 × 6.0 mm，对得上。产品页光谱范围写成 400 to 1100 nm。手册光谱范围最小 400 nm、最大 1100 nm，典型是横线。产品页封装写 Glass epoxy。手册结构表封装写 PWB with pins。产品页封装类别写 Unsealed。手册窗材料写 None。产品页正文写 The S12498 is。手册写成 The S12497 and S12498 are。产品页二级标题只写副题。索引 productExp 把副题和感光面积接上，中间没有空格，并把 × 写成小写 x。产品页可见特性把感光面积和 Easy scintillator mounting 写在同一行。产品页没有写短路电流、工作温度、贮存温度和窗材料。光谱图产品页资源名是 KSPDB0360EA.svg，对得上图号。外形图产品页资源名是 KSPDA0213EA.svg，对得上图号。" +
          placeS12497,
      ]),
    ],
  },

  {
    id: "s12698",
    date: "2026-10",
    companyId: "hamamatsu",
    category: "product",
    title: "S12698：滨松高紫外耐受的紫外监测 Si 光电二极管",
    summary:
      "产品页没有写发布日期。六只共用这一页。手册文件名是 s12698_series_kspd1084e.pdf。末页写 Information described in this material is current as of October 2026。Cat. No. KSPD1084E12 和 Oct. 2026 DN 分成两行，记为约 2026 年 10 月。索引 newState 都是 false，是第 142 行到第 147 行。",
    applications: [],
    technologies: [],
    models: [
      page("S12698", "2026-10", part("S12698"), [
        s12698Page +
          "一级标题写 S12698。aria-label 写 Si photodiode S12698。主图 src 写成 k_s1226-18bk_s1336-18bk_pp_xx.jpg.thumb.252.252.jpg，文件名同时写 S1226-18BK 和 S1336-18BK。alt 写 Si photodiode product photo。相关产品列出 Si photodiode S12698-01、Si photodiode S12698-02 和 Si photodiode S12698-04。图注 alt 都写 Si photodiode product photo。相关产品没有列出 S12698-07 和 S12698-08。",
        "规格表感光面积 1.1 × 1.1 mm，× 是 U+00D7，两边有空格。封装 Metal。封装类别 TO-18。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1000 nm。峰值 800 nm。光灵敏度典型 0.38 A/W。暗电流最大 10 pA。上升时间典型 0.1 μs，μ 是 U+03BC。终端电容典型 25 pF。噪声等效功率典型 1.0×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s12698Measure +
          s12698Chart +
          "外形图 data-asset 写成 KSPDA0209.svg。coreimg 文件名写成小写 kspda0209.svg，时间戳 1739422899437。" +
          s12698Docs,
        `${indexIntro}这一行是第 142 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同，写 High UV tolerance, photodiodes for UV monitor。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-18bk_s1336-18bk_pp_xx.jpg。typeNameSort 写成 S12698。类型的值和显示都写成 --。感光面积 1.1 × 1.1，× 是 U+00D7。光谱范围 190 to 1000。光灵敏度 0.38 A/W。暗电流 10 pA。上升时间 0.1 μs，μ 是 U+03BC。截止频率是 --。终端电容 25 pF。噪声等效功率的值写成 1.0×10<sup>-14</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Metal。封装类别 TO-18。冷却 Non-cooled。手册标 812 KB。索引地址 ${index}。其余五只放在同一页。`,
        s12698SheetLead +
          "结构表这一只封装 TO-18 (2-pin)，感光面积 1.1 × 1.1 mm，和 S12698-07 共用这一行感光面积。电特性型号写成 S12698/-07。短路电流最小 0.6 µA、典型 0.8 µA，µ 是 U+00B5。暗电流最大 10 pA。上升时间 0.1 µs。终端电容 25 pF。分流电阻最小 1 GΩ。噪声等效功率 1 × 10-14。外形图号 KSPDA0209EC。产品页资源名写成 KSPDA0209.svg，没有印 EC。图上写 ϕ4.7 ± 0.1、ϕ3.0、ϕ5.4、Photosensitive area、1.1 × 1.1、UV glass、Photosensitive surface、3.6、2.4、ϕ0.45、Lead、14、2.54。ϕ 是 U+03D5，± 是 U+00B1。公差写 Tolerance unless otherwise noted: ±0.2。感光面中心对管帽中心写成 -0.5≤X≤+0.5 和 -0.5≤Y≤+0.5，≤ 是 U+2264，≤ 两边没有空格。并写 Connected to case。窗玻璃那句写 The UV glass window may extend a maximum of 0.2 mm beyond the upper surface of the cap。产品页光灵敏度 0.38 A/W，测量条件写 λ=800 nm，对得上峰值。产品页暗电流只写最大 10 pA。产品页上升时间 0.1 μs，μ 是 U+03BC。手册单位写成 µs。产品页噪声等效功率写成 1.0×10<sup>-14</sup>。手册写成 1 × 10-14。产品页封装类别 TO-18。手册写成 TO-18 (2-pin)。产品页没有写短路电流、分流电阻、工作温度、贮存温度和窗材料。" +
          placeS12698,
      ]),
      page("S12698-01", "2026-10", part("S12698-01"), [
        s12698Page +
          "一级标题写 S12698-01。aria-label 写 Si photodiode S12698-01。主图 src 写成 k_s1226-5bk_s1336-5bk_pp_xx.jpg.thumb.252.252.jpg，文件名同时写 S1226-5BK 和 S1336-5BK。alt 写 Si photodiode product photo。相关产品列出 Si photodiode S12698、Si photodiode S12698-02 和 Si photodiode S12698-04。",
        "规格表感光面积 2.4 × 2.4 mm，× 是 U+00D7，两边有空格。封装 Metal。封装类别 TO-5。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1000 nm。峰值 800 nm。光灵敏度典型 0.38 A/W。暗电流最大 30 pA。上升时间典型 0.5 μs，μ 是 U+03BC。终端电容典型 230 pF。噪声等效功率典型 2.0×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s12698Measure +
          s12698Chart +
          "外形图 data-asset 写成 KSPDA0210.svg。coreimg 文件名写成小写 kspda0210.svg，时间戳 1711434572792。" +
          s12698Docs,
        `${indexIntro}这一行是第 143 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-5bk_s1336-5bk_pp_xx.jpg。typeNameSort 写成 S12698-0001。类型的值和显示都写成 --。感光面积 2.4 × 2.4。光谱范围 190 to 1000。光灵敏度 0.38 A/W。暗电流 30 pA。上升时间 0.5 μs。截止频率是 --。终端电容 230 pF。噪声等效功率的值写成 2.0×10<sup>-14</sup>。封装 Metal。封装类别 TO-5。冷却 Non-cooled。手册标 812 KB。`,
        `手册仍是 ${s12698Sheet}，记为约 2026 年 10 月。结构表这一只封装 TO-5 (2-pin)，感光面积 2.4 × 2.4 mm，和 S12698-08 共用这一行感光面积。电特性型号写成 S12698-01/-08。短路电流最小 1.7 µA、典型 2.5 µA，µ 是 U+00B5。暗电流最大 30 pA。上升时间 0.5 µs。终端电容 230 pF。分流电阻最小 0.3 GΩ，Ω 是 U+2126。噪声等效功率 2 × 10-14。外形图号 KSPDA0210EC。产品页资源名写成 KSPDA0210.svg。图上写 ϕ5.9 ± 0.1、ϕ8.1 ± 0.1、ϕ9.1、Photosensitive area、2.4 × 2.4、UV glass、Photosensitive surface、4.1、2.9、ϕ0.45、Lead、20、5.08。ϕ 是 U+03D5。公差写 Tolerance unless otherwise noted: ±0.2。感光面中心对管帽中心写成 -0.5≤X≤+0.5 和 -0.5≤Y≤+0.5。并写 Connected to case。窗玻璃那句写 maximum of 0.2 mm。产品页噪声等效功率写成 2.0×10<sup>-14</sup>。手册写成 2 × 10-14。产品页封装类别 TO-5。手册写成 TO-5 (2-pin)。` +
          placeS12698,
      ]),
      page("S12698-02", "2026-10", part("S12698-02"), [
        s12698Page +
          "一级标题写 S12698-02。aria-label 写 Si photodiode S12698-02。主图 src 写成 k_s1226-8bk_s1336-8bk_pp_xx.jpg.thumb.252.252.jpg，文件名同时写 S1226-8BK 和 S1336-8BK。alt 写 Si photodiode product photo。相关产品列出 Si photodiode S12698、Si photodiode S12698-01 和 Si photodiode S12698-04。",
        "规格表感光面积 5.8 × 5.8 mm，× 是 U+00D7，两边有空格。封装 Metal。封装类别 TO-8。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1000 nm。峰值 800 nm。光灵敏度典型 0.38 A/W。暗电流最大 100 pA。上升时间典型 1.5 μs，μ 是 U+03BC。终端电容典型 700 pF。噪声等效功率典型 3.5×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s12698Measure +
          s12698Chart +
          "外形图 data-asset 写成 KSPDA0211.svg。coreimg 文件名写成小写 kspda0211.svg，时间戳 1711434591147。" +
          s12698Docs,
        `${indexIntro}这一行是第 144 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-8bk_s1336-8bk_pp_xx.jpg。typeNameSort 写成 S12698-0002。类型的值和显示都写成 --。感光面积 5.8 × 5.8。光谱范围 190 to 1000。光灵敏度 0.38 A/W。暗电流 100 pA。上升时间 1.5 μs。截止频率是 --。终端电容 700 pF。噪声等效功率的值写成 3.5×10<sup>-14</sup>。封装 Metal。封装类别 TO-8。冷却 Non-cooled。手册标 812 KB。`,
        `手册仍是 ${s12698Sheet}，记为约 2026 年 10 月。结构表这一只封装 TO-8 (2-pin)，感光面积 5.8 × 5.8 mm。电特性这一行单独写 S12698-02。短路电流最小 12 µA、典型 18 µA，µ 是 U+00B5。暗电流最大 100 pA。上升时间 1.5 µs。终端电容 700 pF。分流电阻最小 0.1 GΩ，Ω 是 U+2126。噪声等效功率 3.5 × 10-14。指向性图号 KSPDB0441EA。外形图号 KSPDA0211EC。产品页资源名写成 KSPDA0211.svg。图上写 ϕ10.5 ± 0.1、ϕ12.35 ± 0.1、ϕ13.9、Photosensitive area、5.8 × 5.8、0.085、UV glass、Photosensitive surface、5.0、1.9、ϕ0.45、Lead、15、7.5、Index mark。ϕ 是 U+03D5。公差写 Tolerance unless otherwise noted: ±0.2。感光面中心对管帽中心写成 -0.485≤X≤+0.315 和 -0.4≤Y≤+0.4。并写 Connected to case。窗玻璃那句写 maximum of 0.2 mm。产品页封装类别 TO-8。手册写成 TO-8 (2-pin)。` +
          placeS12698,
      ]),
      page("S12698-04", "2026-10", part("S12698-04"), [
        s12698Page +
          "一级标题写 S12698-04。aria-label 写 Si photodiode S12698-04。主图 src 写成 k_s1226-44bk_s1336-44bk_pp_xx.jpg.thumb.252.252.jpg，文件名同时写 S1226-44BK 和 S1336-44BK。alt 写 Si photodiode product photo。相关产品列出 Si photodiode S12698、Si photodiode S12698-01 和 Si photodiode S12698-02。",
        "规格表感光面积 3.6 × 3.6 mm，× 是 U+00D7，两边有空格。封装 Metal。封装类别 TO-5。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1000 nm。峰值 800 nm。光灵敏度典型 0.38 A/W。暗电流最大 50 pA。上升时间典型 0.6 μs，μ 是 U+03BC。终端电容典型 240 pF。噪声等效功率典型 2.5×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s12698Measure +
          s12698Chart +
          "外形图 data-asset 写成 KSPDA0221.svg。coreimg 文件名写成小写 kspda0221.svg，时间戳 1711434216199。" +
          s12698Docs,
        `${indexIntro}这一行是第 145 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1226-44bk_s1336-44bk_pp_xx.jpg。typeNameSort 写成 S12698-0004。类型的值和显示都写成 --。感光面积 3.6 × 3.6。光谱范围 190 to 1000。光灵敏度 0.38 A/W。暗电流 50 pA。上升时间 0.6 μs。截止频率是 --。终端电容 240 pF。噪声等效功率的值写成 2.5×10<sup>-14</sup>。封装 Metal。封装类别 TO-5。冷却 Non-cooled。手册标 812 KB。`,
        `手册仍是 ${s12698Sheet}，记为约 2026 年 10 月。结构表这一只封装 TO-5 (2-pin)，感光面积 3.6 × 3.6 mm。电特性这一行单独写 S12698-04。短路电流最小 4.3 µA、典型 6.5 µA，µ 是 U+00B5。暗电流最大 50 pA。上升时间 0.6 µs。终端电容 240 pF。分流电阻最小 0.2 GΩ，Ω 是 U+2126。噪声等效功率 2.5 × 10-14。外形图号 KSPDA0221EB。产品页资源名写成 KSPDA0221.svg。图上写 ϕ5.9 ± 0.1、ϕ8.1 ± 0.1、ϕ9.1、Photosensitive area、3.6 × 3.6、0.3、UV glass、Photosensitive surface、4.1、2.9、ϕ0.45、Lead、20、5.08。ϕ 是 U+03D5。公差写 Tolerance unless otherwise noted: ±0.2。感光面中心对管帽中心写成 -0.8≤X≤+0.2 和 -0.5≤Y≤+0.5。并写 Connected to case。窗玻璃那句写 maximum of 0.2 mm。产品页封装类别 TO-5。手册写成 TO-5 (2-pin)。` +
          placeS12698,
      ]),
      page("S12698-07", "2026-10", part("S12698-07"), [
        "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes。name=\"description\" 和 og:description 是同一句，没有写三脚那一句。型号区 class 含 Type--Migration。二级标题写 High UV tolerance, photodiodes for UV monitor。正文在 sources. 后面先是一个不换行空格，U+00A0，再写 The S12698-07 is a 3-pin type with case connection pins electrically independent from anodes.。特性第四条 Resin material not used 后面多一个 br。特性段后面还有一个只含不换行空格的 p。产品页没有写应用栏。下载标 812 KB/PDF。一级标题写 S12698-07。aria-label 写 Si photodiode S12698-07。主图 src 写成 k_s1226-18bk_s1336-18bk_pp_xx.jpg，没有 .thumb.252.252。alt 写 Si photodiode product photo。相关产品列出 Si photodiode S12698、Si photodiode S12698-08、Si photodiode S12698-01、Si photodiode S12698-02 和 Si photodiode S12698-04。S12698-08 那张图的 src 是 k_s12698-08_pp_xx.jpg，没有 alt。其余相关图 alt 写 Si photodiode product photo。",
        "规格表感光面积 1.1 × 1.1 mm，× 是 U+00D7，两边有空格。元素数 1。没有封装类别这一行。封装 Metal。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1000 nm。峰值 800 nm。光灵敏度典型 0.38 A/W。暗电流最大 10 pA。上升时间典型 0.1 μs，μ 是 U+03BC。终端电容典型 25 pF。噪声等效功率典型 1×10<sup>-14</sup> W/Hz<sup>1/2</sup>，1 后面没有 .0，× 两边没有空格。" +
          s12698Measure +
          "测量条件这一格在 noted 后面多一个换行。" +
          s12698Chart +
          "外形图 data-asset 写成 KSPDA0231.svg。coreimg 文件名写成小写 kspda0231.svg，时间戳 1793066122160。" +
          s12698Docs,
        `${indexIntro}这一行是第 146 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 是 null。缩略图文件名是 k_s12698-07_pp_xx.jpg。产品页主图仍用 k_s1226-18bk_s1336-18bk_pp_xx.jpg。typeNameSort 写成 S12698-0007。类型的值写成 UV to NIR (IR sensitivity，括号没有闭合。类型的显示写成 UV to NIR (IR sensitivity suppressed)。感光面积 1.1 × 1.1。光谱范围 190 to 1000。光灵敏度 0.38 A/W。暗电流 10 pA。上升时间 0.1 μs。截止频率是 --。终端电容 25 pF。噪声等效功率的值写成 1×10<sup>-14</sup>，1 后面没有 .0。封装 Metal。封装类别 TO-18。冷却 Non-cooled。手册标 812 KB。产品页规格表没有封装类别。`,
        `手册仍是 ${s12698Sheet}，记为约 2026 年 10 月。结构表这一只封装 TO-18 (3-pin)，感光面积 1.1 × 1.1 mm，和 S12698 共用。电特性与 S12698 写在同一行 S12698/-07。短路电流最小 0.6 µA、典型 0.8 µA。暗电流最大 10 pA。上升时间 0.1 µs。终端电容 25 pF。分流电阻最小 1 GΩ，Ω 是 U+2126。噪声等效功率 1 × 10-14。产品页写成 1×10<sup>-14</sup>。外形图号 KSPDA0231EA。产品页资源名写成 KSPDA0231.svg。图上写 ϕ4.7 ± 0.1、Window、ϕ3.0、ϕ5.4、Photosensitive area、1.1 × 1.1、UV glass、Photosensitive surface、3.7、2.0、0.4 max、ϕ0.43、Lead、(12.7)、ϕ2.54、Case。ϕ 是 U+03D5。公差写 Tolerance unless otherwise noted: ±0.2。感光面中心对管帽中心写成 -0.3≤X≤+0.3 和 -0.2≤Y≤+0.2。窗玻璃那句写 maximum of 0.2 mm。手册写 Case，没有写 Connected to case。产品页正文写 case connection pins electrically independent from anodes。` +
          placeS12698,
      ]),
      page("S12698-08", "2026-10", part("S12698-08"), [
        "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes。name=\"description\" 和 og:description 是同一句，没有写三脚那一句。型号区 class 含 Type--Migration。二级标题写 High UV tolerance, photodiodes for UV monitor。正文在 sources. 后面是一个普通空格，再写 The S12698-08 is a 3-pin type with case connection pins electrically independent from anodes.。特性第四条后面没有多写 br。产品页没有写应用栏。下载标 812 KB/PDF。一级标题写 S12698-08。aria-label 写 Si photodiode S12698-08。主图 src 写成 k_s1226-5bk_s1336-5bk_pp_xx.jpg，没有 .thumb.252.252。alt 写 Si photodiode product photo。相关产品列出 Si photodiode S12698-01、Si photodiode S12698-07、Si photodiode S12698、Si photodiode S12698-02 和 Si photodiode S12698-04。S12698-07 那张图的 src 是 k_s12698-07_pp_xx.jpg，没有 alt。",
        "规格表感光面积 2.4 × 2.4 mm，× 是 U+00D7，两边有空格。封装 Metal。封装类别 TO-5。冷却 Non-cooled。反向电压最大 5 V。光谱范围 190 to 1000 nm。峰值 800 nm。光灵敏度典型 0.38 A/W。暗电流最大 30 pA。上升时间典型 0.5 μs，μ 是 U+03BC。终端电容典型 230 pF。噪声等效功率典型 2.0×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s12698Measure +
          s12698Chart +
          "外形图 data-asset 写成 KSPDA0244.svg。coreimg 文件名写成小写 kspda0244.svg，时间戳 1793066242030。" +
          s12698Docs,
        `${indexIntro}这一行是第 147 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 是 null。缩略图文件名是 k_s12698-08_pp_xx.jpg。产品页主图仍用 k_s1226-5bk_s1336-5bk_pp_xx.jpg。typeNameSort 写成 S12698-0008。类型的值和显示都写成 --。感光面积 2.4 × 2.4。光谱范围 190 to 1000。光灵敏度 0.38 A/W。暗电流 30 pA。上升时间 0.5 μs。截止频率是 --。终端电容 230 pF。噪声等效功率的值写成 2.0×10<sup>-14</sup>。封装 Metal。封装类别 TO-5。冷却 Non-cooled。手册标 812 KB。下一行是第 148 行，S12742-220。它用 s12742_series_kspd1082e.pdf，是别的前缀。`,
        `手册仍是 ${s12698Sheet}，记为约 2026 年 10 月。结构表这一只封装 TO-5 (3-pin)，感光面积 2.4 × 2.4 mm，和 S12698-01 共用。电特性与 S12698-01 写在同一行 S12698-01/-08。短路电流最小 1.7 µA、典型 2.5 µA。暗电流最大 30 pA。上升时间 0.5 µs。终端电容 230 pF。分流电阻最小 0.3 GΩ，Ω 是 U+2126。噪声等效功率 2 × 10-14。产品页写成 2.0×10<sup>-14</sup>。外形图号 KSPDA0244EA。产品页资源名写成 KSPDA0244.svg。图上写 ϕ5.9 ± 0.1、Window、ϕ8.1 ± 0.1、ϕ9.1、Photosensitive area、2.4 × 2.4、UV glass、Photosensitive surface、4.2、2.3、20、5.08、0.4 max、ϕ0.45、Lead、Case。ϕ 是 U+03D5。公差写 Tolerance unless otherwise noted: ±0.2。感光面中心对管帽中心写成 -0.5≤X≤+0.5 和 -0.5≤Y≤+0.5。窗玻璃那句写 maximum of 0.15 mm，其余五只写 0.2 mm。产品页正文写 case connection pins electrically independent from anodes。产品页封装类别 TO-5。手册写成 TO-5 (3-pin)。` +
          placeS12698,
      ]),
    ],
  },

  {
    id: "s12742",
    date: "2025-02",
    companyId: "hamamatsu",
    category: "product",
    title: "S12742：滨松紫外单色滤光 Si 光电二极管",
    summary:
      "产品页没有写发布日期。三只共用这一页。手册文件名是 s12742_series_kspd1082e.pdf。末页写 Information described in this material is current as of February 2025。最后一行写 Cat. No. KSPD1082E08 Feb. 2025 DN，记为约 2025 年 2 月。索引 newState 都是 false，是第 148 行到第 150 行。",
    applications: [],
    technologies: [],
    models: [
      page("S12742-220", "2025-02", part("S12742-220"), [
        "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes。这一页没有 name=\"description\"。og:description 是空标签，没有 content。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Photodiode with a filter for monochromatic light (220 nm) detection。索引 productExp 写成 Photodiode with interference filter。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S12742-220 uses an interference filter for its window and is sensitive only to monochromatic light. The spectral response width is extremely narrow at 11 nm (FWHM), allowing accurate photometry without any effects of stray light. The peak sensitivity wavelength is 220 nm typ. The S12742-220 can be customized to support other peak sensitivity wavelengths such as 340 nm, 560 nm.。560 前面的逗号后面没有空格。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。两条写 Si photodiode with interference filter、Monochromatic light (220 nm) detection。产品页没有写应用栏。下载标 369 KB/PDF。一级标题写 S12742-220。aria-label 写 Si photodiode S12742-220。主图 src 写成 k_s2684-254_pp_xx.jpg.thumb.252.252.jpg，文件名写的是 S2684-254。alt 写 Si photodiode  S12742 product photo，photodiode 和 S12742 之间有两个空格。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents，没有 Notice。相关产品列出 Si photodiode S12742-254 和 Si photodiode S12742-275。相关图 alt 也是两个空格。相关产品没有列出 S16014-220。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。",
        "规格表感光面积 3.6 × 3.6 mm，× 是 U+00D7，两边有空格。封装 Metal。封装类别写成 TO-5，下一行写 with filter。冷却 Non-cooled。反向电压最大 5 V。光谱范围 216 to 224 nm。峰值 220 nm。光灵敏度典型 0.006 A/W。暗电流最大 25 pA。上升时间典型 1 μs，μ 是 U+03BC。终端电容典型 500 pF。噪声等效功率典型 3.3×10<sup>-13</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。没有截止频率。表头 Package category 的 c 是小写。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Typ. 写在温度前面，Photosensitivity: λ=220 nm，λ 是 U+03BB，冒号后面有一个空格，Dark current: V<sub>R</sub>=10 mV，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，Noise equivalant power: V<sub>R</sub>=0 V, λ=λp，unless otherwise noted。equivalant 是页面原文。10 和 k 之间有空格。测量条件没有写上升时间。" +
          s12742Chart +
          s12742Docs,
        `${indexIntro}这一行是第 148 行，newState 是 false。productName 写 Si photodiode。productExp 写 Photodiode with interference filter for monochromatic light (220 nm) detection。产品页二级标题写成 a filter，没有写 interference。thumbAlt 写 Si photodiode  S12742 product photo，中间有两个空格。缩略图文件名是 k_s2684-254_pp_xx.jpg。typeNameSort 写成 S12742-0220。类型的值写成 For monochromatic light，显示写成 For monochromatic light detection。感光面积 3.6 × 3.6，× 是 U+00D7。光谱范围 216 to 224。光灵敏度 0.006 A/W。暗电流 25 pA。上升时间 1 μs，μ 是 U+03BC。截止频率是 --。终端电容 500 pF。噪声等效功率的值写成 3.3×10<sup>-13</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Metal。封装类别的值写成 TO-5<br>with，显示写成 TO-5<br>with filter。冷却 Non-cooled。手册标 369 KB。索引地址 ${index}。其余两只放在同一页。`,
        s12742SheetLead +
          "电特性这一行中心波长最小 216 nm、典型 220 nm、最大 224 nm。半宽最小 7.5 nm、典型 11 nm、最大 14.5 nm。光灵敏度条件 λ=CWL，最小 3.8 mA/W、典型 6 mA/W。产品页写成 0.006 A/W，对得上典型值，没有写最小 3.8 mA/W。产品页光谱范围写成 216 to 224 nm，对得上中心波长的最小和最大。产品页峰值 220 nm。产品页正文写半宽 11 nm，对得上典型值。手册暗电流只写最大 25 pA。产品页上升时间 1 μs，μ 是 U+03BC。手册写成 1 µs。产品页终端电容 500 pF。产品页噪声等效功率写成 3.3×10<sup>-13</sup>。手册写成 3.3 × 10-13。产品页测量条件写 λ=220 nm，并把 equivalent 写成 equivalant。产品页封装写 Metal，封装类别写 TO-5 with filter。手册结构表封装写 TO-5。产品页感光面积写成 3.6 × 3.6 mm。手册写成 3.61 × 3.61 mm。产品页没有写半宽的最小和最大、分流电阻、工作温度和贮存温度。" +
          placeS12742,
      ]),
      page("S12742-254", "2025-02", part("S12742-254"), [
        "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes。name=\"description\" 和 og:description 是同一句。light. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面有一个空格。型号区 class 含 Type--Migration。二级标题写 Photodiode with a filter for monochromatic light (254 nm) detection。正文写 The S12742-254 uses an interference filter for its window and is sensitive only to monochromatic light. The spectral response width is extremely narrow at 10 nm (FWHM), allowing accurate photometry without any effects of stray light. The peak sensitivity wavelength is 254 nm typ. The S12742-254 can be customized to support other peak sensitivity wavelengths such as 340 nm, 560 nm.。560 前面的逗号后面没有空格。特性两条写 Si photodiode with interference filter、Monochromatic light (254 nm) detection。产品页没有写应用栏。下载标 369 KB/PDF。一级标题写 S12742-254。主图仍是 k_s2684-254_pp_xx.jpg.thumb.252.252.jpg。alt 仍是两个空格。相关产品列出 Si photodiode S12742-220 和 Si photodiode S12742-275。",
        "规格表感光面积 3.6 × 3.6 mm，× 是 U+00D7，两边有空格。封装 Metal。封装类别写成 TO-5，下一行写 with filter。冷却 Non-cooled。反向电压最大 5 V。光谱范围 252 to 256 nm。峰值 254 nm。光灵敏度典型 0.018 A/W。暗电流最大 25 pA。上升时间典型 1 μs，μ 是 U+03BC。终端电容典型 500 pF。噪声等效功率典型 9.1×10<sup>-14</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Photosensitivity: λ=254 nm，λ 是 U+03BB，Dark current: V<sub>R</sub>=10 mV，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，Noise equivalent power: V<sub>R</sub>=0 V, λ=λp，unless otherwise noted。这一页把 equivalent 拼对了。测量条件没有写上升时间。" +
          s12742Chart +
          s12742Docs,
        `${indexIntro}这一行是第 149 行，newState 是 false。productName 写 Si photodiode。productExp 写 Photodiode with interference filter for monochromatic light (254 nm) detection。thumbAlt 写 Si photodiode  S12742 product photo，中间有两个空格。缩略图文件名是 k_s2684-254_pp_xx.jpg。typeNameSort 写成 S12742-0254。类型的值写成 For monochromatic light，显示写成 For monochromatic light detection。感光面积 3.6 × 3.6。光谱范围 252 to 256。光灵敏度 0.018 A/W。暗电流 25 pA。上升时间 1 μs。截止频率是 --。终端电容 500 pF。噪声等效功率的值写成 9.1×10<sup>-14</sup>。封装 Metal。封装类别的值写成 TO-5<br>with，显示写成 TO-5<br>with filter。冷却 Non-cooled。手册标 369 KB。`,
        `手册仍是 ${s12742Sheet}，记为约 2025 年 2 月。电特性这一行中心波长最小 252 nm、典型 254 nm、最大 256 nm。半宽最小 8 nm、典型 10 nm、最大 12 nm。光灵敏度最小 12 mA/W、典型 18 mA/W。产品页写成 0.018 A/W，对得上典型值。产品页正文写半宽 10 nm，对得上典型值。暗电流、上升时间、终端电容和分流电阻与另外两只共用。噪声等效功率 9.1 × 10-14。产品页写成 9.1×10<sup>-14</sup>。产品页测量条件写 λ=254 nm。产品页感光面积写成 3.6 × 3.6 mm。手册写成 3.61 × 3.61 mm。` +
          placeS12742,
      ]),
      page("S12742-275", "2025-02", part("S12742-275"), [
        "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes。name=\"description\" 和 og:description 是同一句。light. 和 Features 接上，中间没有空格。型号区 class 含 Type--Migration。二级标题写 Photodiode with a filter for monochromatic light (275 nm) detection。正文写 The S12742-275 uses an interference filter for its window and is sensitive only to monochromatic light. The spectral response width is extremely narrow at 10 nm (FWHM), allowing accurate photometry without any effects of stray light. The peak sensitivity wavelength is 275 nm typ. The S12742-275 can be customized to support other peak sensitivity wavelengths such as 340 nm, 560 nm.。560 前面的逗号后面没有空格。特性两条写 Si photodiode with interference filter、Monochromatic light (275 nm) detection。产品页没有写应用栏。下载标 369 KB/PDF。一级标题写 S12742-275。主图仍是 k_s2684-254_pp_xx.jpg.thumb.252.252.jpg。alt 仍是两个空格。相关产品列出 Si photodiode S12742-220 和 Si photodiode S12742-254。",
        "规格表感光面积 3.6 × 3.6 mm，× 是 U+00D7，两边有空格。封装 Metal。封装类别写成 TO-5，下一行写 with filter。冷却 Non-cooled。反向电压最大 5 V。光谱范围 271 to 279 nm。峰值 275 nm。光灵敏度典型 0.01 A/W。暗电流最大 25 pA。上升时间典型 1 μs，μ 是 U+03BC。终端电容典型 500 pF。噪声等效功率典型 2.0×10<sup>-13</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。测量条件写成一行：Typ. Ta=25 ℃，℃ 是 U+2103，Photosensitivity: λ=220 nm，λ 是 U+03BB，Dark current: V<sub>R</sub>=10 mV，Terminal capacitance: V<sub>R</sub>=0 V, f=10 kHz，Noise equivalant power: V<sub>R</sub>=0 V, λ=λp，unless otherwise noted。这一页峰值是 275 nm，测量条件仍写 λ=220 nm。equivalant 是页面原文。测量条件没有写上升时间。" +
          s12742Chart +
          s12742Docs,
        `${indexIntro}这一行是第 150 行，newState 是 false。productName 写 Si photodiode。productExp 写 Photodiode with interference filter for monochromatic light (275 nm) detection。thumbAlt 写 Si photodiode  S12742 product photo，中间有两个空格。缩略图文件名是 k_s2684-254_pp_xx.jpg。typeNameSort 写成 S12742-0275。类型的值写成 For monochromatic light，显示写成 For monochromatic light detection。感光面积 3.6 × 3.6。光谱范围 271 to 279。光灵敏度 0.01 A/W。暗电流 25 pA。上升时间 1 μs。截止频率是 --。终端电容 500 pF。噪声等效功率的值写成 2.0×10<sup>-13</sup>。封装 Metal。封装类别的值写成 TO-5<br>with，显示写成 TO-5<br>with filter。冷却 Non-cooled。手册标 369 KB。下一行是第 151 行，S12915-16R。它用 s12915_series_kspd1086e.pdf，是别的前缀。`,
        `手册仍是 ${s12742Sheet}，记为约 2025 年 2 月。电特性这一行中心波长最小 271 nm、典型 275 nm、最大 279 nm。半宽最小 6.5 nm、典型 10 nm、最大 13.5 nm。光灵敏度最小 6 mA/W、典型 10 mA/W。产品页写成 0.01 A/W，对得上典型值。产品页正文写半宽 10 nm，对得上典型值。暗电流、上升时间、终端电容和分流电阻与另外两只共用。噪声等效功率 2.0 × 10-13。产品页写成 2.0×10<sup>-13</sup>。产品页峰值 275 nm，测量条件却写 λ=220 nm。产品页感光面积写成 3.6 × 3.6 mm。手册写成 3.61 × 3.61 mm。` +
          placeS12742,
      ]),
    ],
  },

  {
    id: "s12915",
    date: "2024-09",
    companyId: "hamamatsu",
    category: "product",
    title: "S12915：滨松可见到近红外通用测光 Si 光电二极管",
    summary:
      "产品页没有写发布日期。四只共用这一页。手册文件名是 s12915_series_kspd1086e.pdf。末页写 Information described in this material is current as of September 2024。最后一行写 Cat. No. KSPD1086E05 Sep. 2024 DN，记为约 2024 年 9 月。索引 newState 都是 false，是第 151 行到第 154 行。",
    applications: [],
    technologies: [],
    models: [
      page("S12915-16R", "2024-09", part("S12915-16R"), [
        s12915Page +
          "一级标题写 S12915-16R。aria-label 写 Si photodiode S12915-16R。主图 src 写成 k_s1227-16br_s1337-16br_s12915-16r_pp.xx.jpg.thumb.252.252.jpg，pp 和 xx 之间是句点，文件名同时写 S1227-16BR、S1337-16BR 和 S12915-16R。alt 写 Si photodiode product photo。相关产品列出 Si photodiode S2387-16R、Si photodiode S2387-33R、Si photodiode S2387-66R、Si photodiode S2387-1010R、Si photodiode S12915-33R、Si photodiode S12915-66R 和 Si photodiode S12915-1010R。",
        "规格表对照 S2387-16R。窗材料 Plastic potting。封装这一行写 2.7 × 15 mm，× 是 U+00D7。感光面积 1.1 × 5.9 mm。有效感光面积 6.4 mm²。反向电压最大 30 V。工作温度 -20 ～ +60 ℃，贮存温度 -20 ～ +80 ℃，～ 是 U+FF5E，℃ 是 U+2103。光谱范围 340 ～ 1100 nm。峰值 960 nm。光灵敏度典型 0.64 A/W，对照列写 0.58 A/W。短路电流典型 5.8 μA，μ 是 U+03BC，对照列写 6.0 μA。暗电流最大 5 pA。暗电流温度系数 1.12 times/℃。上升时间典型 1.8 μs。终端电容典型 740 pF，对照列写 730 pF。分流电阻典型 50 GΩ，Ω 是 U+03A9。噪声等效功率 9.0 × 10<sup>-16</sup> W/Hz<sup>1/2</sup>，× 两边有空格，对照列写 9.9 × 10<sup>-16</sup>。测量条件末尾的单位格写 -。" +
          "光谱图是 svg，data-asset 写成 KSPBD0371EA,0.svg，逗号后面是 0。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成 kspbd0371ea%2C0.svg，时间戳 1635494714304。光谱图没有 alt。暗电流图 data-asset 写成 KSPBD0372EA.svg。coreimg 文件名写成 kspbd0372ea.svg，时间戳 1635494714614。暗电流图没有 alt。外形图 data-asset 写成 KSPDA0106EB.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0106eb.svg，时间戳 1635494549016。外形图没有 alt。" +
          s12915Docs,
        `${indexIntro}这一行是第 151 行，newState 是 false。productName 写 Si photodiode。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1227-16br_s1337-16br_s12915-16r_pp.xx.jpg，pp 和 xx 之间是句点。typeNameSort 写成 S12915-0016R。类型的值和显示都写成 --。感光面积 1.1 × 5.9，× 是 U+00D7。光谱范围 340 to 1100。光灵敏度 0.64 A/W。暗电流 5 pA。上升时间 1.8 μs，μ 是 U+03BC。截止频率是 --。终端电容 740 pF。噪声等效功率的值写成 9.0×10<sup>-16</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic。封装类别 --。冷却 Non-cooled。手册标 520 KB。索引地址 ${index}。其余三只放在同一页。产品页规格表没有封装类别，也没有冷却，封装这一行写的是 2.7 × 15 mm。`,
        s12915SheetLead +
          "结构表这一只有效感光面积 6.0 mm2。产品页写成 6.4 mm²。电特性这一只短路电流最小 4.6 µA、典型 5.8 µA，µ 是 U+00B5。暗电流最大 5 pA。上升时间 1.8 µs。终端电容 740 pF。分流电阻最小 2 GΩ、典型 50 GΩ，Ω 是 U+2126，最小和典型与 S12915-33R 共用。噪声等效功率 9.0 × 10-16，也与 S12915-33R 共用。产品页噪声等效功率写成 9.0 × 10<sup>-16</sup>。外形图可见图号 KSPDA0106EB。文本层写成 KSPDA0106EC。产品页资源名是 KSPDA0106EB.svg。图上写 Hole (2 ×) φ0.8、2.7 ± 0.1、Photosensitive area、1.0 × 6.0、15 ± 0.15、13.5 ± 0.13、Resin、φ0.5 Lead、6.2、Anode terminal mark、8.5 ± 0.2。产品页和索引感光面积写成 1.1 × 5.9 mm。手册外形图写成 1.0 × 6.0。树脂那句写 The resin potting may extend a maximum of 0.1 mm above the upper surface of the package。产品页光灵敏度 0.64 A/W，对得上。产品页上升时间 1.8 μs。产品页终端电容 740 pF。产品页分流电阻只写典型 50 GΩ。产品页测量条件把上升时间写成 VR=0 V, f=10 kHz。手册上升时间条件写 RL=1 kΩ。" +
          placeS12915,
      ]),
      page("S12915-33R", "2024-09", part("S12915-33R"), [
        s12915Page +
          "一级标题写 S12915-33R。主图 src 写成 k_s1227-33br_s1337-33br_s12915-33r_pp_xx.jpg.thumb.252.252.jpg，pp 和 xx 之间是下划线。相关产品列出 Photodiode module C10439-01、四只 S2387，以及另外三只 S12915。C10439-01 那张图 alt 写 C10439 product photo。测量条件这一格 colspan 是 3，没有单独的单位横线。",
        "规格表对照 S2387-33R。窗材料 Plastic potting。封装这一行写 6 × 7.6 mm，× 是 U+00D7。感光面积 2.4 × 2.4 mm。有效感光面积 5.7 mm²。反向电压最大 30 V。工作温度 -20 ～ +60 ℃，贮存温度 -20 ～ +80 ℃。光谱范围 340 ～ 1100 nm。峰值 960 nm。光灵敏度典型 0.64 A/W，对照列写 0.58 A/W。短路电流典型 5.7 μA，对照列写 5.8 μA。暗电流最大 5 pA。上升时间典型 1.6 μs，对照列写 1.8 μs。终端电容典型 680 pF，对照列写 730 pF。分流电阻典型 50 GΩ，Ω 是 U+03A9。噪声等效功率 9.0 × 10<sup>-16</sup> W/Hz<sup>1/2</sup>，对照列写 9.9 × 10<sup>-16</sup>。" +
          "光谱图仍是 KSPBD0371EA,0.svg。暗电流图仍是 KSPBD0372EA.svg，与 S12915-16R 共用。外形图 data-asset 写成 KSPDA0108EB.svg。coreimg 文件名写成小写 kspda0108eb.svg，时间戳 1635494549265。" +
          s12915Docs,
        `${indexIntro}这一行是第 152 行，newState 是 false。productExp 与二级标题相同。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s1227-33br_s1337-33br_s12915-33r_pp_xx.jpg。typeNameSort 写成 S12915-0033R。类型 --。感光面积 2.4 × 2.4。光谱范围 340 to 1100。光灵敏度 0.64 A/W。暗电流 5 pA。上升时间 1.6 μs。截止频率是 --。终端电容 680 pF。噪声等效功率的值写成 9.0×10<sup>-16</sup>。封装 Ceramic。封装类别 --。冷却 Non-cooled。手册标 520 KB。产品页封装这一行写 6 × 7.6 mm。`,
        `手册仍是 ${s12915Sheet}，记为约 2024 年 9 月。结构表这一只有效感光面积 5.7 mm2，对得上产品页。短路电流最小 5.0 µA、典型 5.7 µA。暗电流最大 5 pA。上升时间 1.6 µs。终端电容 680 pF。分流电阻和噪声等效功率与 S12915-16R 共用。外形图号 KSPDA0108EB。产品页资源名也是 KSPDA0108EB.svg。图上写 Photosensitive area、2.4 × 2.4、7.6 ± 0.1、6.0 ± 0.1、2.0 ± 0.1、0.35、Resin、φ0.5 Lead、10.5、6.6 ± 0.3、5.0 ± 0.3、Anode terminal mark。产品页感光面积 2.4 × 2.4 mm，对得上外形图。` +
          placeS12915,
      ]),
      page("S12915-66R", "2024-09", part("S12915-66R"), [
        s12915Page +
          "一级标题写 S12915-66R。主图 src 写成 k_s1227-66br_s1337-66br_s12915-66r_pp_xx.jpg.thumb.252.252.jpg。相关产品列出另外三只 S12915、Photodiode module C10439-02 和四只 S2387。测量条件末尾的单位格写 -。",
        "规格表对照 S2387-66R。窗材料 Plastic potting。封装这一行写 8.9 × 10.1 mm，× 是 U+00D7。感光面积 5.8 × 5.8 mm。有效感光面积 33 mm²。反向电压最大 30 V。光谱范围 340 ～ 1100 nm。峰值 960 nm。光灵敏度典型 0.64 A/W，对照列写 0.58 A/W。短路电流典型 33 μA，对照列写 31 μA。暗电流最大 50 pA。上升时间典型 9 μs，对照列写 10 μs。终端电容典型 4000 pF，对照列写 4300 pF。分流电阻典型 10 GΩ，Ω 是 U+03A9。噪声等效功率 2.0 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>，对照列写 2.2 × 10<sup>-15</sup>。" +
          "光谱图仍是 KSPBD0371EA,0.svg。暗电流图 data-asset 写成 KSPBD0373EA,0.svg。coreimg 文件名写成 kspbd0373ea%2C0.svg，时间戳 1635494715003。外形图 data-asset 写成 KSPDA0110EB.svg。coreimg 文件名写成小写 kspda0110eb.svg，时间戳 1635494527085。" +
          s12915Docs,
        `${indexIntro}这一行是第 153 行，newState 是 false。productExp 与二级标题相同。缩略图文件名是 k_s1227-66br_s1337-66br_s12915-66r_pp_xx.jpg。typeNameSort 写成 S12915-0066R。感光面积 5.8 × 5.8。光谱范围 340 to 1100。光灵敏度 0.64 A/W。暗电流 50 pA。上升时间的值写成 9，显示写成 9 μs。截止频率是 --。终端电容 4000 pF。噪声等效功率的值写成 2.0×10<sup>-15</sup>。封装 Ceramic。封装类别 --。冷却 Non-cooled。手册标 520 KB。产品页封装这一行写 8.9 × 10.1 mm。`,
        `手册仍是 ${s12915Sheet}，记为约 2024 年 9 月。结构表这一只有效感光面积 33 mm2。短路电流最小 26 µA、典型 33 µA。暗电流最大 50 pA，与 S12915-1010R 共用这一格。上升时间 9 µs。终端电容 4000 pF。分流电阻最小 0.2 GΩ、典型 10 GΩ。噪声等效功率 2.0 × 10-15。外形图号 KSPDA0110EB。产品页资源名也是 KSPDA0110EB.svg。图上写 Photosensitive area、5.8 × 5.8、10.1 ± 0.1、8.9 ± 0.1、2.0 ± 0.1、0.75、0.3、φ0.5 Lead、10.5、0.5、9.2 ± 0.3、7.4 ± 0.2、8.0 ± 0.3、Anode terminal mark。` +
          placeS12915,
      ]),
      page("S12915-1010R", "2024-09", part("S12915-1010R"), [
        "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 在型号和竖线之间有一个空格。keywords 写 Si photodiodes。name=\"description\" 和 og:description 是同一句，把 S2387 和 series 写成 S2387series，中间没有空格。可见正文仍写 S2387 series，中间有空格。environments. 和 Features 接上，中间没有空格。型号区 class 含 Type--Migration。二级标题写 For visible to IR, general-purpose photometry。正文与另外三只相同，仍写 S2387 series。特性三条相同。产品页没有写应用栏。下载标 520 KB/PDF。一级标题写 S12915-1010R。主图 src 写成 k_s1227-1010br_s1337-1010br_s12915-1010r_pp_xx.jpg.thumb.252.252.jpg。相关产品列出 Photodiode module C10439-03、另外三只 S12915 和四只 S2387。",
        "规格表对照 S2387-1010R。窗材料 Plastic potting。封装这一行写 15 × 16.5 mm，× 是 U+00D7。感光面积 10 × 10 mm。有效感光面积 100 mm²。反向电压最大 30 V。光谱范围 340 ～ 1100 nm。峰值 960 nm。光灵敏度典型 0.64 A/W，对照列写 0.58 A/W。短路电流典型 95 μA，对照列写 91 μA。暗电流最大 50 pA。上升时间典型 33 μs，μ 是 U+03BC。终端电容典型 13000 pF，对照列写 12000 pF。分流电阻典型 5 GΩ，Ω 是 U+03A9。噪声等效功率 2.8 × 10<sup>-15</sup> W/Hz<sup>1/2</sup>，对照列写 3.1 × 10<sup>-15</sup>。测量条件与另外三只相同，上升时间条件写成 VR=0 V, f=10 kHz。测量条件末尾的单位格写 -。" +
          "光谱图仍是 KSPBD0371EA,0.svg。暗电流图 data-asset 写成 KSPBD0374EA,0.svg。coreimg 文件名写成 kspbd0374ea%2C0.svg，时间戳 1635494715304。外形图 data-asset 写成 KSPDA0112EB.svg。coreimg 文件名写成小写 kspda0112eb.svg，时间戳 1635494527332。" +
          s12915Docs,
        `${indexIntro}这一行是第 154 行，newState 是 false。productExp 与二级标题相同。缩略图文件名是 k_s1227-1010br_s1337-1010br_s12915-1010r_pp_xx.jpg。typeNameSort 写成 S12915-1010R。感光面积 10 × 10。光谱范围 340 to 1100。光灵敏度 0.64 A/W。暗电流 50 pA。上升时间 33 μs。截止频率是 --。终端电容 13000 pF。噪声等效功率的值写成 2.8×10<sup>-15</sup>。封装 Ceramic。封装类别 --。冷却 Non-cooled。手册标 520 KB。产品页封装这一行写 15 × 16.5 mm。下一行是第 155 行，S13337-01。它用 s13337-01_kpin1095e.pdf，是别的前缀。`,
        `手册仍是 ${s12915Sheet}，记为约 2024 年 9 月。结构表这一只有效感光面积 100 mm2。短路电流最小 76 µA、典型 95 µA。暗电流最大 50 pA。上升时间 33 µs。终端电容 13000 pF。分流电阻最小 0.05 GΩ、典型 5 GΩ，Ω 是 U+2126。噪声等效功率 2.8 × 10-15。外形图号 KSPDA0112EB。产品页资源名也是 KSPDA0112EB.svg。图上写 Photosensitive area、10 × 10、16.5 ± 0.2、15.0 ± 0.15、2.15 ± 0.1、0.9、0.3、φ0.5 Lead、10.5、0.5、15.1 ± 0.3、12.5 ± 0.2、13.7 ± 0.3、Anode terminal mark。产品页描述把 S2387series 写成一个词。` +
          placeS12915,
      ]),
    ],
  },

  {
    id: "s13337-01",
    date: "2023-03",
    companyId: "hamamatsu",
    category: "product",
    title: "S13337-01：滨松紫外到近红外高速 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s13337-01_kpin1095e.pdf。末页写 Information described in this material is current as of March 2023。最后一行写 Cat. No. KPIN1095E01 Mar. 2023 DN，记为约 2023 年 3 月。索引 newState 是 false，是第 155 行。",
    applications: [],
    technologies: [],
    models: [
      page("S13337-01", "2023-03", part("S13337-01"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 写成 Si PIN photodiode S13337-01，型号和竖线之间有一个空格。keywords 写 Si photodiodes。name=\"description\" 和 og:description 是同一句。region. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Si PIN photodiode for UV to near infrared region。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S13337-01 is a surface mount type Si PIN photodiode in a ceramic package with glass. This achieves high-speed response in the UV to near infrared region.。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。三条写 High-speed response、Surface mount type, compact, chip carrier package、Compatible with lead-free reflow soldering。产品页没有写应用栏。下载标 481 KB/PDF。aria-label 写 Si PIN photodiode S13337-01。主图 src 写成 k_s13337-01_pp_xx.jpg.thumb.252.252.jpg。alt 写 S13337-01 product photo。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents，没有 Notice。产品页没有相关产品。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。" +
          "一级标题写 S13337-01。",
        "规格表感光面积 φ0.8 mm，φ 是 U+03C6。封装 Ceramic。封装类别 Surface mount type。冷却 Non-cooled。反向电压最大 20 V。光谱范围 320 to 1000 nm。峰值 800 nm。光灵敏度典型 0.57 A/W。暗电流最大 500 pA。没有上升时间。截止频率典型 500 MHz。终端电容典型 3 pF。噪声等效功率典型 3.1×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s13337Measure +
          "光谱图是 svg，data-asset 写成 kpinb0453ea.svg，全部小写。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成 kpinb0453ea.svg，时间戳 1635494748435。光谱图没有 alt。外形图 data-asset 写成 kpina0127ea.svg，全部小写。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成 kpina0127ea.svg，时间戳 1635494696086。外形图没有 alt。" +
          s13337Docs,
        `${indexIntro}这一行是第 155 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Si PIN photodiode for UV to near infrared region。产品页二级标题也是这一句。thumbAlt 写 S13337-01 product photo。缩略图文件名是 k_s13337-01_pp_xx.jpg。typeNameSort 写成 S13337-0001。类型的值和显示都写成 --。感光面积的值写成 φ0.8，φ 是 U+03C6，显示写成 φ0.8 mm。光谱范围 320 to 1000。光灵敏度 0.57 A/W。暗电流 500 pA。上升时间是 --。截止频率 500 MHz。终端电容 3 pF。噪声等效功率的值写成 3.1×10<sup>-15</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Ceramic。封装类别的值写成 Surface mount，显示写成 Surface mount type。冷却 Non-cooled。手册标 481 KB。索引地址 ${index}。下一行是第 156 行，S13773。它用 s13773_s15193_kpin1088e.pdf，是别的前缀。`,
        s13337SheetLead +
          "产品页光灵敏度 0.57 A/W，对得上典型 570 mA/W，没有写最小 500 mA/W。产品页暗电流只写最大 500 pA，没有写典型 3 pA。产品页截止频率 500 MHz，对得上。手册截止频率条件还写了 RL=50 Ω、λ=830 nm 和 -3 dB。产品页终端电容 3 pF，条件 VR=10 V, f=1 MHz，对得上。产品页噪声等效功率写成 3.1×10<sup>-15</sup>。手册写成 3.1 × 10-15。产品页峰值 800 nm、反向电压 20 V、感光面积 φ0.8 mm，对得上。产品页光谱范围写成 320 to 1000 nm。手册光谱范围典型 320 to 1000 nm，最小和最大是横线。产品页封装写 Ceramic，封装类别写 Surface mount type。手册封装写 Ceramic，窗材料写 Borosilicate glass。产品页没有写窗材料、工作温度、贮存温度和焊接温度。光谱图产品页资源名是 kpinb0453ea.svg，对得上图号 KPINB0453EA，字母改成小写。外形图产品页资源名是 kpina0127ea.svg，对得上图号 KPINA0127EA。" +
          placeS13337,
      ]),
    ],
  },

  {
    id: "s13773",
    date: "2019-11",
    companyId: "hamamatsu",
    category: "product",
    title: "S13773：滨松表面贴装高速 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s13773_s15193_kpin1088e.pdf。末页写 The content of this document is current as of November 2019。最后一行写 Cat. No. KPIN1088E05 Nov. 2019 DN，记为约 2019 年 11 月。索引 newState 是 false，是第 156 行。",
    applications: ["auto"],
    technologies: [],
    models: [
      page("S13773", "2019-11", s13773PageUrl, [
        "产品页没有写发布日期。索引 detailUrl 仍写硅光电二极管路径，打开后以 302 跳到 https://www.hamamatsu.com/us/en/product/optical-sensors/distance-position-sensor/lidar-sensor/si-photodiode-for-lidar/S13773.html 。这一页用跳转后的产品页。导语写 Si PIN photodiode。页面标题和 og:title 写成 Si PIN photodiode S13773，型号和竖线之间有一个空格。keywords 写 Si photodiodes,Si photodiodes for LiDAR，逗号后面没有空格，末尾没有空格。name=\"description\" 和 og:description 是同一句。monitoring. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。500 MHz 后面有一个空格，再接连字符，连字符后面没有空格。后面两条特性之间也是连字符，连字符前后都没有空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Surface mount type, high-speed Si photodiode。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S13773 is a Si PIN photodiode with sensitivities in the visible to near infrared range and is compatible with lead-free solder reflow. The S13773 features high-speed response while the S15193 features improved near infrared sensitivity. They are suitable for distance measurement laser monitoring.。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。三条写 High-speed response: 500 MHz、Surface mount type、High reliability (wide temperature range)。产品页没有写应用栏。下载标 1.1 MB/PDF。aria-label 写 Si PIN photodiode S13773。主图 src 写成 k_s13773_pp_xx.jpg.thumb.252.252.jpg。alt 写 Si photodiode product photo。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents，没有 Notice。相关产品列出 Si PIN photodiode S15193，链接走 lidar-sensor 路径。相关产品图 src 写成 k_s13773_pp_xx.jpg，没有 .thumb.252.252。alt 写 Si photodiode product photo。S15193 是第 170 行，前缀不同，不放进这一页。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。面包屑同时列出 Distance & position sensors、LiDAR sensors、Si photodiodes for LiDAR，以及 Photodiodes、Si photodiodes。LiDAR 索引 https://www.hamamatsu.com/us/en/product/optical-sensors/distance-position-sensor/lidar-sensor/si-photodiode-for-lidar.html 的一级标题写 Si photodiodes for LiDAR。说明写 Our silicon PIN photodiodes are cost-effective, high-speed detectors with high sensitivity in the visible and NIR regions. Standard products are automotive-grade, meeting the reliability requirements for high temperature environments. Specific detectors can be customized to meet unique automotive LiDAR market requirements, such as element size, gap size, and coating material.。meta description 只写到 automotive-grade.，没有后面两句。这一行是 LiDAR 索引第 1 行，newState 是 false。LiDAR 索引比硅光电二极管索引多了峰值、元素数和反向电压，没有噪声等效功率。峰值 800 nm。元素数 1。反向电压 20 V。暗电流 500 pA。截止频率 500 MHz。终端电容 3 pF。上升时间是 --。" +
          "一级标题写 S13773。",
        "规格表感光面积 φ0.8 mm，φ 是 U+03C6。元素数 1。封装 Glass epoxy。冷却 Non-cooled。反向电压最大 20 V。光谱范围 380 to 1000 nm。峰值 800 nm。光灵敏度典型 0.54 A/W。暗电流最大 500 pA。没有上升时间。截止频率典型 500 MHz。终端电容典型 3 pF。没有噪声等效功率。" +
          s13773Measure +
          "光谱图是 svg，data-asset 写成 kpin0406ec.svg，全部小写，没有印 B。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成 kpin0406ec.svg，时间戳 1635494719308。光谱图没有 alt。外形图 data-asset 写成 KPINA0119EB.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kpina0119eb.svg，时间戳 1635494587708。外形图没有 alt。" +
          s13773Docs,
        `${indexIntro}这一行是第 156 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Surface mount type, high-speed Si photodiode。产品页二级标题也是这一句。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s13773_pp_xx.jpg。typeNameSort 写成 S13773。类型的值和显示都写成 --。感光面积的值写成 φ0.8，φ 是 U+03C6，显示写成 φ0.8 mm。光谱范围 380 to 1000。光灵敏度 0.54 A/W。暗电流 500 pA。上升时间是 --。截止频率 500 MHz。终端电容 3 pF。噪声等效功率的值和显示都是 --。封装的值写成 Glass，显示写成 Glass epoxy。封装类别的值写成 Surface mount，显示写成 Surface mount type。冷却 Non-cooled。手册标 1.1 MB。索引地址 ${index}。下一行是第 157 行，S13954-01CT。它用 s13954-01ct_kspd1088e.pdf，是别的前缀。`,
        s13773SheetLead +
          "产品页光灵敏度 0.54 A/W，对得上典型值，没有写最小 0.5 A/W。产品页暗电流只写最大 500 pA，没有写典型 10 pA。产品页截止频率 500 MHz，对得上。手册截止频率条件还写了 λ=830 nm、RL=50 Ω 和 -3 dB。产品页终端电容只写典型 3 pF，没有写最大 4 pF。产品页测量条件把终端电容频率写成 f=10 MHz。手册电特性表写成 f=10 kHz。手册终端电容图写成 f=1 MHz。产品页测量条件把 λ=830 nm 写在 Terminal capacitance 后面，截止频率条件没有写波长。产品页峰值 800 nm、反向电压 20 V、感光面积 φ0.8 mm，对得上。产品页光谱范围写成 380 to 1000 nm。手册光谱范围典型 380 to 1000 nm，最小和最大是横线。产品页封装写 Glass epoxy。手册封装也写 Glass epoxy，窗材料写 Silicone resin。索引封装的值写成 Glass。产品页规格表没有封装类别，索引写 Surface mount type。产品页没有写窗材料、工作温度、贮存温度、焊接条件和噪声等效功率。手册噪声等效功率典型 1.1 × 10-14、最大 8.3 × 10-14。索引噪声等效功率是 --。光谱图产品页资源名是 kpin0406ec.svg，手册图号是 KPINB0406EC，资源名没有印 B。外形图产品页资源名是 KPINA0119EB.svg，对得上图号 KPINA0119EB。" +
          placeS13773,
      ]),
    ],
  },

  {
    id: "s13954-01ct",
    date: "2021-01",
    companyId: "hamamatsu",
    category: "product",
    title: "S13954-01CT：滨松宽温高速 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s13954-01ct_kspd1088e.pdf。末页写 Information described in this material is current as of January 2021。最后一行写 Cat. No. KSPD1088E01 Jan. 2021 DN，记为约 2021 年 1 月。索引 newState 是 false，是第 157 行。",
    applications: [],
    technologies: [],
    models: [
      page("S13954-01CT", "2021-01", part("S13954-01CT"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 写成 Si photodiode S13954-01CT，没有写 PIN，型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。achieved. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。各条特性之间也是连字符，连字符前后都没有空格。原文把不换行空格写成 &amp;nbsp;。解析后 230 MHz 后面是字面的 &nbsp;。reﬂow 的 ﬂ 是 U+FB02。ϕ 是 U+03D5。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Applicable to lead-free solder reﬂow and wide temperature range。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S13954-01CT is a photodiode that is applicable to lead-free solder reﬂow and has an extremely wide operating and storage temperature range (-40 to +125 °C). A high-speed response (230 MHz typ.) is achieved.。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。五条写 Suitable for lead-free solder reﬂow、Surface mount type, small and thin leadless package、Operating/storage temperature: -40 to +125 °C、Photosensitive area: ϕ1.5 mm、High-speed response: 230 MHz，后面是一个普通空格，再是一个不换行空格 U+00A0，再是一个普通空格，然后写 (VR=3 V, RL=50 Ω, λ=650 nm, -3 dB)。产品页没有写应用栏。下载标 609 KB/PDF。aria-label 写 Si photodiode S13954-01CT。主图 src 写成 k_s13954-01ct_pp_xx.jpg.thumb.252.252.jpg。alt 写 S13954-01CT product photo。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents，没有 Notice。产品页没有相关产品。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。" +
          "一级标题写 S13954-01CT。",
        "规格表感光面积 φ1.5 mm，φ 是 U+03C6。封装 Glass epoxy。封装类别 Surface mount type。冷却 Non-cooled。反向电压最大 10 V。光谱范围 320 to 1000 nm。峰值 780 nm。光灵敏度典型 0.49 A/W。暗电流最大 1000 pA。没有上升时间。截止频率典型 230 MHz。终端电容典型 13 pF。没有噪声等效功率。" +
          s13954Measure +
          "光谱图是 svg，data-asset 写成 KPINB0423EA.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kpinb0423ea.svg，时间戳 1635494736108。光谱图没有 alt。外形图 data-asset 写成 KPINA0123EA.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kpina0123ea.svg，时间戳 1635494672040。外形图没有 alt。" +
          s13954Docs,
        `${indexIntro}这一行是第 157 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Suitable for lead-free solder reflow, operating/storage temperature: -40 to +125 °C。产品页二级标题不是这一句。thumbAlt 写 S13954-01CT product photo。缩略图文件名是 k_s13954-01ct_pp_xx.jpg。typeNameSort 写成 S13954-0001CT。类型的值和显示都写成 --。感光面积的值写成 φ1.5，φ 是 U+03C6，显示写成 φ1.5 mm。光谱范围 320 to 1000。光灵敏度 0.49 A/W。暗电流 1000 pA。上升时间是 --。截止频率 230 MHz。终端电容 13 pF。噪声等效功率的值和显示都是 --。封装的值写成 Glass，显示写成 Glass epoxy。封装类别的值写成 Surface mount，显示写成 Surface mount type。冷却 Non-cooled。手册标 609 KB。索引地址 ${index}。下一行是第 158 行，S13955-01。它用 s13955-01_etc_kspd1087e.pdf，是别的前缀。`,
        s13954SheetLead +
          "产品页光灵敏度 0.49 A/W。手册典型写成 0.5 A/W，最小 0.4 A/W。产品页暗电流只写最大 1000 pA，对得上手册最大 1 nA，没有写典型 0.01 nA。产品页截止频率 230 MHz，对得上典型值，没有写最小 125 MHz。手册截止频率条件还写了 λ=650 nm 和 -3 dB。产品页测量条件的截止频率只写 VR=3 V, RL=50 Ω。产品页终端电容只写典型 13 pF，没有写最大 25 pF，条件 VR=3 V, f=1 MHz，对得上。产品页峰值 780 nm、反向电压 10 V，对得上。产品页光谱范围写成 320 to 1000 nm。手册光谱范围典型 320 to 1000 nm，最小和最大是横线。产品页感光面积写成 φ1.5 mm。手册写成 ϕ1.5 mm。产品页封装写 Glass epoxy，封装类别写 Surface mount type。手册封装写 Epoxy/Glass，窗材料写 Silicone resin。产品页没有写窗材料、工作温度、贮存温度和回流焊条件。光谱图产品页资源名是 KPINB0423EA.svg，对得上图号 KPINB0423EA。外形图产品页资源名是 KPINA0123EA.svg，对得上图号 KPINA0123EA。" +
          placeS13954,
      ]),
    ],
  },

  {
    id: "s13955-01",
    date: "2023-09",
    companyId: "hamamatsu",
    category: "product",
    title: "S13955-01：滨松背面入射 CSP Si 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s13955-01_etc_kspd1087e.pdf。末页写 Information described in this material is current as of September 2023。最后一行写 Cat. No. KSPD1087E03 Sep. 2023 DN，记为约 2023 年 9 月。索引 newState 是 false，是第 158 行。",
    applications: [],
    technologies: [],
    models: [
      page("S13955-01", "2023-09", part("S13955-01"), [
        "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 写成 Si photodiode S13955-01，型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。side by side. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。各条特性之间也是连字符，连字符前后都没有空格。原文把 dead space 和 around 写成 dead spacearound，把 area 和 and 写成 areaand，把 scintillator 和 can 写成 scintillatorcan，把 X-ray 和 inspection 写成 X-rayinspection，中间都没有空格。原文把不换行空格写成 &amp;nbsp，没有分号。解析后 scintillator 后面是字面的 &nbsp。× 是 U+00D7。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Back-illuminated photodiodes with CSP structure。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 A scintillator can be coupled directly on the chip by using a back-illuminated photodiode. It is designed with minimal dead space around the product. This makes it possible to arrange multiple products side by side.。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。四条写 Spectral response range: 400 to 1100 nm、Package size: 7.52 × 7.52 mm、Easy coupling to scintillator、Easy coupling with a scintillator。第四条后面另起一行，行首是不换行空格 U+00A0，再写 Because there are no wires in the photosensitive area and the optical coupling efficiency with an scintillator can be maximized, it suitable for non-destructive X-ray inspection equipment.。产品页没有写应用栏。下载标 367 KB/PDF。aria-label 写 Si photodiode S13955-01。主图 src 写成 k_s13955-01_pp_xx.jpg.thumb.252.252.jpg。alt 写 S13955-01 product photo。没有图注。锚点是 Notice、Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents。Notice 正文写 The chip of this product is not sealed and is exposed. 下一行写 Parts such as electrodes on the chip are not protected by an enclosure or window and so require especially strict care during handling compared to ordinary products. 再下一行写 Before using this product, always read “Precautions / Unsealed products” described below.。引号是弯引号，“ 是 U+201C，” 是 U+201D。这段后面多一个 </p>。相关产品列出 Si photodiode S13956-01 和 Si photodiode S13957-01。相关产品图 src 分别写成 k_s13956-01_pp_xx.jpg 和 k_s13957-01_pp_xx.jpg，没有 .thumb.252.252。alt 分别写 S13956-01 product photo 和 S13957-01 product photo。这两只前缀不同，不放进这一页。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。" +
          "一级标题写 S13955-01。",
        "规格表感光面积 6.97 × 6.97 mm，× 是 U+00D7，两边有空格。封装 Glass epoxy。封装类别 Unsealed。冷却 Non-cooled。反向电压最大 10 V。光谱范围 400 to 1100 nm。峰值 960 nm。光灵敏度典型 0.61 A/W。暗电流最大 1000 pA。上升时间典型 15 μs，μ 是 U+03BC。终端电容典型 500 pF。没有截止频率，也没有噪声等效功率。" +
          s13955Measure +
          "光谱图是 svg，data-asset 写成 KSPDB0367EA.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kspdb0367ea.svg，时间戳 1635494712754。光谱图没有 alt。外形图 data-asset 写成 KSPDA0214EA.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0214ea.svg，时间戳 1635494576586。外形图没有 alt。" +
          s13955Docs,
        `${indexIntro}这一行是第 158 行，newState 是 false。productName 写 Si photodiode。productExp 写 Back-illuminated photodiodes with CSP structure, package size: 7.52 x 7.52 mm，乘号是普通字母 x。产品页二级标题只写到 CSP structure。thumbAlt 写 S13955-01 product photo。缩略图文件名是 k_s13955-01_pp_xx.jpg。typeNameSort 写成 S13955-0001。类型的值和显示都写成 --。感光面积 6.97 × 6.97，× 是 U+00D7。光谱范围 400 to 1100。光灵敏度 0.61 A/W。暗电流 1000 pA。上升时间 15 μs，μ 是 U+03BC。截止频率是 --。终端电容 500 pF。噪声等效功率的值和显示都是 --。封装的值写成 Glass，显示写成 Glass epoxy。封装类别 Unsealed。冷却 Non-cooled。手册标 367 KB。索引地址 ${index}。下一行是第 159 行，S13956-01。它用同一份 s13955-01_etc_kspd1087e.pdf，是别的前缀。`,
        s13955SheetLead +
          "产品页光灵敏度 0.61 A/W，对得上 λ=920 nm 的典型值，没有写最小 0.55 A/W，也没有写 λ=540 nm 的 0.42 A/W。产品页测量条件写 λ=920 nm。产品页暗电流只写最大 1000 pA，没有写典型 50 pA。产品页上升时间 15 μs，μ 是 U+03BC。手册写成 15 µs，µ 是 U+00B5。手册上升时间条件还写了 VR=0 V、RL=1 kΩ 和 λ=650 nm。产品页测量条件没有写上升时间。产品页终端电容只写典型 500 pF，没有写最小 300 pF 和最大 700 pF。产品页测量条件把终端电容频率写成 f=10 kH，没有写 z。手册写成 f=10 kHz。产品页峰值 960 nm、反向电压 10 V、感光面积 6.97 × 6.97 mm，对得上。产品页光谱范围写成 400 to 1100 nm，对得上。产品页封装写 Glass epoxy，封装类别写 Unsealed。手册封装写 Glass epoxy。产品页没有写封装尺寸、元件尺寸、短路电流、工作温度、贮存温度和回流焊条件。手册这一只封装尺寸 7.52 × 7.52 mm，元件尺寸 7.37 × 7.37 mm。短路电流最小 36 µA、典型 46 µA。光谱图产品页资源名是 KSPDB0367EA.svg，对得上图号 KSPDB0367EA。外形图产品页资源名是 KSPDA0214EA.svg，对得上图号 KSPDA0214EA。" +
          placeS13955,
      ]),
    ],
  },

  {
    id: "s13956-01",
    date: "2023-09",
    companyId: "hamamatsu",
    category: "product",
    title: "S13956-01：滨松背面入射 CSP Si 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s13955-01_etc_kspd1087e.pdf。末页写 Information described in this material is current as of September 2023。最后一行写 Cat. No. KSPD1087E03 Sep. 2023 DN，记为约 2023 年 9 月。索引 newState 是 false，是第 159 行。",
    applications: [],
    technologies: [],
    models: [
      page("S13956-01", "2023-09", part("S13956-01"), [
        "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 写成 Si photodiode S13956-01，型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。side by side. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。各条特性之间也是连字符，连字符前后都没有空格。原文把 dead space 和 around 写成 dead spacearound，把 area 和 and 写成 areaand，把 scintillator 和 can 写成 scintillatorcan，把 X-ray 和 inspection 写成 X-rayinspection，中间都没有空格。原文把不换行空格写成 &amp;nbsp，没有分号。解析后 scintillator 后面是字面的 &nbsp。× 是 U+00D7。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Back-illuminated photodiodes with CSP structure。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 A scintillator can be coupled directly on the chip by using a back-illuminated photodiode. It is designed with minimal dead space around the product. This makes it possible to arrange multiple products side by side.。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。四条写 Spectral response range: 400 to 1100 nm、Package size: 3 × 3 mm、Easy coupling to scintillator、Easy coupling with a scintillator。第四条后面另起一行，行首是不换行空格 U+00A0，再写 Because there are no wires in the photosensitive area and the optical coupling efficiency with an scintillator can be maximized, it suitable for non-destructive X-ray inspection equipment.。产品页没有写应用栏。下载标 367 KB/PDF。aria-label 写 Si photodiode S13956-01。主图 src 写成 k_s13956-01_pp_xx.jpg.thumb.252.252.jpg。alt 写 S13956-01 product photo。没有图注。锚点是 Notice、Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents。Notice 正文写 The chip of this product is not sealed and is exposed. 下一行写 Parts such as electrodes on the chip are not protected by an enclosure or window and so require especially strict care during handling compared to ordinary products. 再下一行写 Before using this product, always read “Precautions / Unsealed products” described below.。引号是弯引号，“ 是 U+201C，” 是 U+201D。这段后面多一个 </p>。相关产品列出 Si photodiode S13955-01 和 Si photodiode S13957-01。相关产品图 src 分别写成 k_s13955-01_pp_xx.jpg 和 k_s13957-01_pp_xx.jpg，没有 .thumb.252.252。alt 分别写 S13955-01 product photo 和 S13957-01 product photo。这两只前缀不同，不放进这一页。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。" +
          "一级标题写 S13956-01。",
        "规格表感光面积 2.5 × 2.5 mm，× 是 U+00D7，两边有空格。封装 Glass epoxy。封装类别 Unsealed。冷却 Non-cooled。反向电压最大 10 V。光谱范围 400 to 1100 nm。峰值 960 nm。光灵敏度典型 0.61 A/W。暗电流最大 300 pA。上升时间典型 15 μs，μ 是 U+03BC。终端电容典型 60 pF。没有截止频率，也没有噪声等效功率。" +
          s13955Measure +
          "光谱图是 svg，data-asset 写成 KSPDB0367EA.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kspdb0367ea.svg，时间戳 1635494712754。光谱图没有 alt。外形图 data-asset 写成 KSPDA0215EA.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0215ea.svg，时间戳 1635494576829。外形图没有 alt。" +
          s13955Docs,
        `${indexIntro}这一行是第 159 行，newState 是 false。productName 写 Si photodiode。productExp 写 Back-illuminated photodiodes with CSP structure, package area: 3 x 3 mm，乘号是普通字母 x。S13955-01 的索引写成 package size。产品页二级标题只写到 CSP structure。thumbAlt 写 S13956-01 product photo。缩略图文件名是 k_s13956-01_pp_xx.jpg。typeNameSort 写成 S13956-0001。类型的值和显示都写成 --。感光面积 2.5 × 2.5，× 是 U+00D7。光谱范围 400 to 1100。光灵敏度 0.61 A/W。暗电流 300 pA。上升时间 15 μs，μ 是 U+03BC。截止频率是 --。终端电容 60 pF。噪声等效功率的值和显示都是 --。封装的值写成 Glass，显示写成 Glass epoxy。封装类别 Unsealed。冷却 Non-cooled。手册标 367 KB。索引地址 ${index}。下一行是第 160 行，S13957-01。它用同一份 s13955-01_etc_kspd1087e.pdf，是别的前缀。`,
        s13956SheetLead +
          "产品页光灵敏度 0.61 A/W，对得上 λ=920 nm 的典型值，没有写最小 0.55 A/W，也没有写 λ=540 nm 的 0.42 A/W。产品页测量条件写 λ=920 nm。产品页暗电流只写最大 300 pA，没有写典型 10 pA。产品页上升时间 15 μs，μ 是 U+03BC。手册写成 15 µs，µ 是 U+00B5。手册上升时间条件还写了 VR=0 V、RL=1 kΩ 和 λ=650 nm。产品页测量条件没有写上升时间。产品页终端电容只写典型 60 pF，没有写最小 40 pF 和最大 90 pF。产品页测量条件把终端电容频率写成 f=10 kH，没有写 z。手册写成 f=10 kHz。产品页峰值 960 nm、反向电压 10 V、感光面积 2.5 × 2.5 mm，对得上。产品页光谱范围写成 400 to 1100 nm，对得上。产品页封装写 Glass epoxy，封装类别写 Unsealed。手册封装写 Glass epoxy。产品页没有写封装尺寸、元件尺寸、短路电流、工作温度、贮存温度和回流焊条件。手册这一只封装尺寸 3 × 3 mm，元件尺寸 2.8 × 2.8 mm。短路电流最小 4.5 µA、典型 5.5 µA。光谱图产品页资源名是 KSPDB0367EA.svg，对得上图号 KSPDB0367EA。外形图产品页资源名是 KSPDA0215EA.svg，对得上图号 KSPDA0215EA。" +
          placeS13955,
      ]),
    ],
  },

  {
    id: "s13957-01",
    date: "2023-09",
    companyId: "hamamatsu",
    category: "product",
    title: "S13957-01：滨松背面入射 CSP Si 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s13955-01_etc_kspd1087e.pdf。末页写 Information described in this material is current as of September 2023。最后一行写 Cat. No. KSPD1087E03 Sep. 2023 DN，记为约 2023 年 9 月。索引 newState 是 false，是第 160 行。",
    applications: [],
    technologies: [],
    models: [
      page("S13957-01", "2023-09", part("S13957-01"), [
        "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 写成 Si photodiode S13957-01，型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。side by side. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。各条特性之间也是连字符，连字符前后都没有空格。原文把 dead space 和 around 写成 dead spacearound，把 area 和 and 写成 areaand，把 scintillator 和 can 写成 scintillatorcan，把 X-ray 和 inspection 写成 X-rayinspection，中间都没有空格。原文把不换行空格写成 &amp;nbsp，没有分号。解析后 scintillator 后面是字面的 &nbsp。× 是 U+00D7。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Back-illuminated photodiodes with CSP structure。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 A scintillator can be coupled directly on the chip by using a back-illuminated photodiode. It is designed with minimal dead space around the product. This makes it possible to arrange multiple products side by side.。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。四条写 Spectral response range: 400 to 1100 nm、Package size: 5 × 5 mm、Easy coupling to scintillator、Easy coupling with a scintillator。第四条后面另起一行，行首是不换行空格 U+00A0，再写 Because there are no wires in the photosensitive area and the optical coupling efficiency with an scintillator can be maximized, it suitable for non-destructive X-ray inspection equipment.。产品页没有写应用栏。下载标 367 KB/PDF。aria-label 写 Si photodiode S13957-01。主图 src 写成 k_s13957-01_pp_xx.jpg.thumb.252.252.jpg。alt 写 S13957-01 product photo。没有图注。锚点是 Notice、Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents。Notice 正文写 The chip of this product is not sealed and is exposed. 下一行写 Parts such as electrodes on the chip are not protected by an enclosure or window and so require especially strict care during handling compared to ordinary products. 再下一行写 Before using this product, always read “Precautions / Unsealed products” described below.。引号是弯引号，“ 是 U+201C，” 是 U+201D。这段后面多一个 </p>。相关产品列出 Si photodiode S13955-01 和 Si photodiode S13956-01。相关产品图 src 分别写成 k_s13955-01_pp_xx.jpg 和 k_s13956-01_pp_xx.jpg，没有 .thumb.252.252。alt 分别写 S13955-01 product photo 和 S13956-01 product photo。这两只前缀不同，不放进这一页。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。" +
          "一级标题写 S13957-01。",
        "规格表感光面积 4.7 × 4.7 mm，× 是 U+00D7，两边有空格。封装 Glass epoxy。封装类别 Unsealed。冷却 Non-cooled。反向电压最大 10 V。光谱范围 400 to 1100 nm。峰值 960 nm。光灵敏度典型 0.61 A/W。暗电流最大 1000 pA。上升时间典型 15 μs，μ 是 U+03BC。终端电容典型 230 pF。没有截止频率，也没有噪声等效功率。" +
          s13955Measure +
          "光谱图是 svg，data-asset 写成 KSPDB0367EA.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kspdb0367ea.svg，时间戳 1635494712754。光谱图没有 alt。外形图 data-asset 写成 KSPDA0216EA,0.svg，图号后面有逗号和 0。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0216ea%2C0.svg，时间戳 1635494577092。外形图没有 alt。" +
          s13955Docs,
        `${indexIntro}这一行是第 160 行，newState 是 false。productName 写 Si photodiode。productExp 写 Back-illuminated photodiodes with CSP structure, package area: 5 x 5 mm，乘号是普通字母 x。S13955-01 的索引写成 package size。产品页二级标题只写到 CSP structure。thumbAlt 写 S13957-01 product photo。缩略图文件名是 k_s13957-01_pp_xx.jpg。typeNameSort 写成 S13957-0001。类型的值和显示都写成 --。感光面积 4.7 × 4.7，× 是 U+00D7。光谱范围 400 to 1100。光灵敏度 0.61 A/W。暗电流 1000 pA。上升时间 15 μs，μ 是 U+03BC。截止频率是 --。终端电容 230 pF。噪声等效功率的值和显示都是 --。封装的值写成 Glass，显示写成 Glass epoxy。封装类别 Unsealed。冷却 Non-cooled。手册标 367 KB。索引地址 ${index}。下一行是第 161 行，S13993。它用 s13993_kpin1092e.pdf，是别的前缀。`,
        s13957SheetLead +
          "产品页光灵敏度 0.61 A/W，对得上 λ=920 nm 的典型值，没有写最小 0.55 A/W，也没有写 λ=540 nm 的 0.42 A/W。产品页测量条件写 λ=920 nm。产品页暗电流只写最大 1000 pA，没有写典型 40 pA。产品页上升时间 15 μs，μ 是 U+03BC。手册写成 15 µs，µ 是 U+00B5。手册上升时间条件还写了 VR=0 V、RL=1 kΩ 和 λ=650 nm。产品页测量条件没有写上升时间。产品页终端电容只写典型 230 pF，没有写最大 350 pF，手册最小是横线。产品页测量条件把终端电容频率写成 f=10 kH，没有写 z。手册写成 f=10 kHz。产品页峰值 960 nm、反向电压 10 V、感光面积 4.7 × 4.7 mm，对得上。产品页光谱范围写成 400 to 1100 nm，对得上。产品页封装写 Glass epoxy，封装类别写 Unsealed。手册封装写 Glass epoxy。产品页没有写封装尺寸、元件尺寸、短路电流、工作温度、贮存温度和回流焊条件。手册这一只封装尺寸 5 × 5 mm，元件尺寸 4.86 × 4.86 mm。短路电流最小 18 µA、典型 22 µA。光谱图产品页资源名是 KSPDB0367EA.svg，对得上图号 KSPDB0367EA。外形图产品页资源名是 KSPDA0216EA,0.svg，手册图号是 KSPDA0216EA，资源名多了逗号和 0。" +
          placeS13955,
      ]),
    ],
  },

  {
    id: "s13993",
    date: "2024-12",
    companyId: "hamamatsu",
    category: "product",
    title: "S13993：滨松直接辐射探测大面积 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s13993_kpin1092e.pdf。末页写 Information described in this material is current as of December 2024。最后一行写 Cat. No. KPIN1092E03 Dec. 2024 DN，记为约 2024 年 12 月。索引 newState 是 false，是第 161 行。",
    applications: [],
    technologies: [],
    models: [
      page("S13993", "2024-12", part("S13993"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 写成 Si PIN photodiode S13993，型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。region. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。各条特性之间也是连字符，连字符前后都没有空格。原文把 large-area 写成 large large-area，large 写了两遍，第二遍带连字符。可见正文写成 large area，没有连字符。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Large-area Si PIN photodiode for direct radiation detection。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S13993 is an unsealed type large area Si PIN photodiode for direct radiation detection. Since the photosensitive area is coated with Al, there is no sensitivity in the ultraviolet to near infrared region.。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。四条写 High quantum efficiency、High energy resolution、Low capacitance、Depletion layer: 0.3 mm。产品页没有写应用栏。下载标 316 KB/PDF。aria-label 写 Si PIN photodiode S13993。主图 src 写成 k_s13993_pp_xx.jpg.thumb.252.252.jpg。alt 写 S13993 product photo。没有图注。锚点是 Notice、Specifications、Photosensitivity vs. X-ray energy (theoretical value)、Dimensional outline (unit: mm) 和 Related documents。Notice 正文写 The chip of this product is not sealed and is exposed. 下一行写 Parts such as electrodes on the chip are not protected by an enclosure or window and so require especially strict care during handling compared to ordinary products. 再下一行写 Before using this product, always read “Precautions / Unsealed products” described below.。引号是弯引号，“ 是 U+201C，” 是 U+201D。这段后面多一个 </p>。产品页没有相关产品。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。" +
          "一级标题写 S13993。",
        "规格表感光面积 10 × 10 mm，× 是 U+00D7，两边有空格。封装 Ceramic。封装类别 Unsealed。冷却 Non-cooled。反向电压最大 100 V。暗电流最大 6000 pA。截止频率典型 40 MHz。终端电容典型 40 pF。没有光谱范围，没有光灵敏度，没有上升时间，也没有噪声等效功率。" +
          s13993Measure +
          "灵敏度图是 svg，data-asset 写成 kpinb0437ea.svg，全部小写。目录名是 03_15_new_Product_graph_svg。coreimg 文件名也写成小写 kpinb0437ea.svg，时间戳 1635494747345。灵敏度图没有 alt。外形图 data-asset 写成 KPINA0125.svg，没有 EB。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kpina0125.svg，时间戳 1739423313929。外形图没有 alt。" +
          s13993Docs,
        `${indexIntro}这一行是第 161 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Large-area Si PIN photodiode for direct radiation detection。产品页二级标题也是这一句。thumbAlt 写 S13993 product photo。缩略图文件名是 k_s13993_pp_xx.jpg。typeNameSort 写成 S13993。类型的值写成 For direct radiation，显示写成 For direct radiation detection。method 里的类型值写成 For direct radiation detection。感光面积 10 × 10，× 是 U+00D7。光谱范围的值和显示都是 --。光灵敏度的值和显示都是 --。暗电流 6000 pA。上升时间是 --。截止频率 40 MHz。终端电容 40 pF。噪声等效功率的值和显示都是 --。封装 Ceramic。封装类别 Unsealed。冷却 Non-cooled。手册标 316 KB。索引地址 ${index}。联系地址末尾没有 .html。下一行是第 162 行，S14016-01DT。它用 s14016-01dt_kpin1089e.pdf，是别的前缀。`,
        s13993SheetLead +
          "产品页暗电流只写最大 6000 pA，对得上手册最大 6 nA，没有写典型 2 nA。产品页测量条件把暗电流写成 VR=70 mV。手册写成 VR=70 V。产品页截止频率 40 MHz，对得上典型值。手册截止频率条件还写了 VR=70 V、RL=50 Ω、λ=780 nm 和 -3 dB，并注 Without Al coating on photosensitive area。产品页测量条件没有写截止频率。产品页终端电容只写典型 40 pF，没有写最大 60 pF，条件 VR=70 V, f=10 kHz，对得上。产品页反向电压 100 V、感光面积 10 × 10 mm，对得上。产品页没有写光谱范围和光灵敏度。手册也没有光谱范围和光灵敏度表值。正文写感光面涂 Al，紫外到近红外没有灵敏度。产品页封装写 Ceramic，封装类别写 Unsealed。手册封装写 Ceramic，窗材料写 None。产品页没有写耗尽层厚度、窗材料、工作温度和贮存温度。手册耗尽层厚度 0.3 mm。产品页特性写 Depletion layer: 0.3 mm。灵敏度图产品页资源名是 kpinb0437ea.svg，手册图号是 KPINB0437EA，资源名全部小写。外形图产品页资源名是 KPINA0125.svg，手册图号是 KPINA0125EB，资源名没有印 EB。" +
          placeS13993,
      ]),
    ],
  },

  {
    id: "s14016-01dt",
    date: "2020-03",
    companyId: "hamamatsu",
    category: "product",
    title: "S14016-01DT：滨松紧凑塑料封装 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s14016-01dt_kpin1089e.pdf。末页写 The content of this document is current as of March 2020。最后一行写 Cat. No. KPIN1089E02 Mar. 2020 DN，记为约 2020 年 3 月。索引 newState 是 false，是第 162 行。",
    applications: [],
    technologies: [],
    models: [
      page("S14016-01DT", "2020-03", part("S14016-01DT"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 写成 Si PIN photodiode S14016-01DT，型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。原文把 type 和 plastic 写成 typeplastic，中间没有空格。package. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。各条特性之间也是连字符，连字符前后都没有空格。× 是 U+00D7。λ 是 U+03BB。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Compact photosensor in a plastic package。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S14016-01DT is a Si PIN photodiode for visible to near infrared range. It is provided in a compact surface mount type plastic package.。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。四条写 Surface mount type, compact、Package size: 4 × 3 mm、Photosensitive area: 1.8 × 2.1 mm、High sensitivity: 0.7 A/W (λ=960 nm)。产品页没有写应用栏。下载标 400 KB/PDF。aria-label 写 Si PIN photodiode S14016-01DT。主图 src 写成 k_s14016-01dt_pp_xx.jpg.thumb.252.252.jpg。alt 写 S14016-01DT product photo。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents，没有 Notice。产品页没有相关产品。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。" +
          "一级标题写 S14016-01DT。",
        "规格表感光面积 1.8 × 2.1 mm，× 是 U+00D7，两边有空格。封装 Glass epoxy。封装类别 Surface mount type。冷却 Non-cooled。反向电压最大 10 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.7 A/W。暗电流最大 10000 pA。截止频率典型 10 MHz。终端电容典型 12 pF。没有上升时间，也没有噪声等效功率。" +
          s14016Measure +
          "光谱图是 svg，data-asset 写成 KPINB0414EA.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kpinb0414ea.svg，时间戳 1635494711434。光谱图没有 alt。外形图 data-asset 写成 KPICA0120EA.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kpica0120ea.svg，时间戳 1635494552608。外形图没有 alt。" +
          s14016Docs,
        `${indexIntro}这一行是第 162 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Compact photosensor in a plastic package, package area: 4 x 3 mm，乘号是普通字母 x。产品页二级标题只写到 plastic package。thumbAlt 写 S14016-01DT product photo。缩略图文件名是 k_s14016-01dt_pp_xx.jpg。typeNameSort 写成 S14016-0001DT。类型的值和显示都写成 --。感光面积 1.8 × 2.1，× 是 U+00D7。光谱范围 320 to 1100。光灵敏度 0.7 A/W。暗电流 10000 pA。上升时间是 --。截止频率 10 MHz。终端电容 12 pF。噪声等效功率的值和显示都是 --。封装的值写成 Glass，显示写成 Glass epoxy。封装类别的值写成 Surface mount，显示写成 Surface mount type。冷却 Non-cooled。手册标 400 KB。索引地址 ${index}。联系地址末尾没有 .html。下一行是第 163 行，S14536-320。它用 s14536_series_etc_kpin1090e.pdf，是别的前缀。`,
        s14016SheetLead +
          "产品页光灵敏度 0.7 A/W，对得上典型值，没有写最小 0.6 A/W。产品页暗电流只写最大 10000 pA，对得上手册最大 10 nA，没有写典型 0.1 nA。产品页截止频率 10 MHz，对得上典型值，没有写最小 5 MHz。手册截止频率条件还写了 VR=5 V、RL=50 Ω 和 -3 dB。产品页测量条件的截止频率写成 RL=50 Ω,-3 dB，逗号后面没有空格。产品页终端电容只写典型 12 pF，没有写最大 24 pF，条件 VR=5 V, f=1 MHz，对得上。产品页峰值 960 nm、反向电压 10 V，对得上。产品页光谱范围写成 320 to 1100 nm。手册光谱范围典型 320 to 1100 nm，最小和最大是横线。产品页感光面积写成 1.8 × 2.1 mm。手册结构表写成 2.1 × 1.8 mm。手册特性写成 1.8 × 2.1 mm。产品页封装写 Glass epoxy，封装类别写 Surface mount type。手册封装写 Epoxy。产品页没有写窗材料、工作温度、贮存温度和焊接温度。光谱图产品页资源名是 KPINB0414EA.svg，对得上图号 KPINB0414EA。外形图产品页资源名是 KPICA0120EA.svg，手册图号是 KPINA0120EA，资源名把 N 写成了 C。" +
          placeS14016,
      ]),
    ],
  },

  {
    id: "s14536",
    date: "2026-08",
    companyId: "hamamatsu",
    category: "product",
    title: "S14536：滨松高能粒子探测 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。两只共用这一页。手册文件名是 s14536_series_etc_kpin1090e.pdf。末页写 Information described in this material is current as of August 2026。最后一行写 Cat. No. KPIN1090E03 Aug. 2026 DN，记为约 2026 年 8 月。索引 newState 都是 false，是第 163 行和第 164 行。",
    applications: [],
    technologies: [],
    models: [
      page("S14536-320", "2026-08", part("S14536-320"), [
        s14536Page +
          "页面标题和 og:title 写成 Si PIN photodiode S14536-320，型号和竖线之间有一个空格。aria-label 写 Si PIN photodiode S14536-320。一级标题写 S14536-320。",
        s14536Spec +
          "芯片厚度 320 ± 15 μm，± 是 U+00B1。全耗尽电压最大 100 V。暗电流最大 100 nA。截止频率 3 MHz。终端电容 860 pF。" +
          s14536Outline +
          s14536Docs,
        `${indexIntro}这一行是第 163 行，newState 是 false。productName 写 Si PIN photodiode。productExp 与二级标题相同，写 Si detectors for high-energy particles。thumbAlt 写 S14536 product photo。缩略图文件名是 k_s14536_pp_xx.jpg。typeNameSort 写成 S14536-0320。类型的值写成 For high-energy，显示写成 For high-energy particles。method 里的类型值写成 For high-energy particles。感光面积 48.1 × 48.1，× 是 U+00D7。光谱范围的值和显示都是 --。光灵敏度的值和显示都是 --。暗电流 100000 pA。上升时间是 --。截止频率 3 MHz。终端电容的值和显示都是 --。噪声等效功率的值和显示都是 --。封装的值写成 Glass，显示写成 Glass epoxy。封装类别 Unsealed。冷却 Non-cooled。手册标 284 KB。索引地址 ${index}。联系地址末尾没有 .html。另一只 S14536-500 放在同一页。产品页规格表没有封装，也没有封装类别和冷却。产品页暗电流写成 100 nA。产品页终端电容写成 860 pF。`,
        s14536SheetLead +
          "结构表这一只芯片厚度 320 ± 15 μm。反向电压 120 V，符号写成 VR。全耗尽电压典型 60 V、最大 100 V。暗电流条件 VR=VD，典型 10 nA、最大 100 nA。截止频率 3 MHz。终端电容条件 f=10 kHz，860 pF。外形图表里这一只 A 是 1.9。产品页芯片厚度 320 ± 15 μm，对得上。产品页全耗尽电压只写最大 100 V，没有写典型 60 V。产品页暗电流只写最大 100 nA，没有写典型 10 nA。产品页截止频率 3 MHz，对得上。产品页终端电容 860 pF，对得上。产品页没有写反向电压、功耗、工作温度、贮存温度、表面取向和温度系数。索引暗电流写成 100000 pA，对得上最大 100 nA。索引终端电容写成 --。产品页规格表也没有写封装。索引封装的值写成 Glass，显示写成 Glass epoxy。手册正文写 mounted on a PC board。外形图产品页资源名是 KPINA0121.svg，手册图号是 KPINA0121EB，资源名没有印 EB。" +
          placeS14536,
      ]),
      page("S14536-500", "2026-08", part("S14536-500"), [
        s14536Page +
          "页面标题和 og:title 写成 Si PIN photodiode S14536-500，型号和竖线之间有一个空格。aria-label 写 Si PIN photodiode S14536-500。一级标题写 S14536-500。正文仍写 The S14536 series。",
        s14536Spec +
          "芯片厚度 500 ± 15 μm，± 是 U+00B1。全耗尽电压最大 170 V。暗电流最大 200 nA。截止频率 5 MHz。终端电容 550 pF。" +
          s14536Outline +
          s14536Docs,
        `${indexIntro}这一行是第 164 行，newState 是 false。productName 写 Si PIN photodiode。productExp 与二级标题相同，写 Si detectors for high-energy particles。thumbAlt 写 S14536 product photo。缩略图文件名是 k_s14536_pp_xx.jpg。typeNameSort 写成 S14536-0500。类型的值写成 For high-energy，显示写成 For high-energy particles。method 里的类型值写成 For high-energy particles。感光面积 48.1 × 48.1，× 是 U+00D7。光谱范围的值和显示都是 --。光灵敏度的值和显示都是 --。暗电流 200000 pA。上升时间是 --。截止频率 5 MHz。终端电容的值和显示都是 --。噪声等效功率的值和显示都是 --。封装的值写成 Glass，显示写成 Glass epoxy。封装类别 Unsealed。冷却 Non-cooled。手册标 284 KB。索引地址 ${index}。联系地址末尾没有 .html。下一行是第 165 行，S14537-150。它用同一本手册，前缀不同。产品页规格表没有封装，也没有封装类别和冷却。产品页暗电流写成 200 nA。产品页终端电容写成 550 pF。`,
        s14536SheetLead +
          "结构表这一只芯片厚度 500 ± 15 μm。反向电压 200 V，符号写成 VR。全耗尽电压典型 100 V、最大 170 V。暗电流条件 VR=VD，典型 20 nA、最大 200 nA。截止频率 5 MHz。终端电容条件 f=10 kHz，550 pF。外形图表里这一只 A 是 2.1。产品页芯片厚度 500 ± 15 μm，对得上。产品页全耗尽电压只写最大 170 V，没有写典型 100 V。产品页暗电流只写最大 200 nA，没有写典型 20 nA。产品页截止频率 5 MHz，对得上。产品页终端电容 550 pF，对得上。产品页没有写反向电压、功耗、工作温度、贮存温度、表面取向和温度系数。索引暗电流写成 200000 pA，对得上最大 200 nA。索引终端电容写成 --。产品页规格表也没有写封装。索引封装的值写成 Glass，显示写成 Glass epoxy。手册正文写 mounted on a PC board。外形图产品页资源名是 KPINA0121.svg，手册图号是 KPINA0121EB，资源名没有印 EB。" +
          placeS14536,
      ]),
    ],
  },

  {
    id: "s14537",
    date: "2026-08",
    companyId: "hamamatsu",
    category: "product",
    title: "S14537：滨松高能粒子探测 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。三只共用这一页。手册文件名是 s14536_series_etc_kpin1090e.pdf。末页写 Information described in this material is current as of August 2026。最后一行写 Cat. No. KPIN1090E03 Aug. 2026 DN，记为约 2026 年 8 月。索引 newState 都是 false，是第 165 行到第 167 行。",
    applications: [],
    technologies: [],
    models: [
      page("S14537-150", "2026-08", part("S14537-150"), [
        s14537Page +
          "页面标题和 og:title 写成 Si PIN photodiode S14537-150，型号和竖线之间有一个空格。aria-label 写 Si PIN photodiode S14537-150。一级标题写 S14537-150。",
        s14537Spec +
          "芯片厚度 150 ± 15 μm，± 是 U+00B1。全耗尽电压最大 120 V。暗电流最大 100 nA。截止频率 4.5 MHz。终端电容 600 pF。" +
          s14537Outline +
          s14536Docs,
        `${indexIntro}这一行是第 165 行，newState 是 false。productName 写 Si PIN photodiode。productExp 与二级标题相同，写 Si detectors for high-energy particles。thumbAlt 写 S14537 product photo。缩略图文件名是 k_s14537_pp_xx.jpg。typeNameSort 写成 S14537-0150。类型的值写成 For high-energy，显示写成 For high-energy particles。method 里的类型值写成 For high-energy particles。感光面积 28.1 × 28.1，× 是 U+00D7。光谱范围的值和显示都是 --。光灵敏度的值和显示都是 --。暗电流 100000 pA。上升时间是 --。截止频率 4.5 MHz。终端电容的值和显示都是 --。噪声等效功率的值和显示都是 --。封装的值写成 Glass，显示写成 Glass epoxy。封装类别 Unsealed。冷却 Non-cooled。手册标 284 KB。索引地址 ${index}。联系地址末尾没有 .html。另外两只 S14537-320 和 S14537-500 放在同一页。产品页规格表没有封装，也没有封装类别和冷却。产品页暗电流写成 100 nA。产品页终端电容写成 600 pF。`,
        s14537SheetLead +
          "结构表这一只芯片厚度 150 ± 15 μm。反向电压 140 V，符号写成 VR。全耗尽电压典型 100 V、最大 120 V。暗电流条件 VR=VD，典型 25 nA、最大 100 nA。截止频率 4.5 MHz。终端电容条件 f=10 kHz，600 pF。外形图表里这一只 A 是 1.75。频率图上这一只标成 S15437-150*4。注 *4 写 λ=405 nm。产品页芯片厚度 150 ± 15 μm，对得上。产品页全耗尽电压只写最大 120 V，没有写典型 100 V。产品页暗电流只写最大 100 nA，没有写典型 25 nA。产品页截止频率 4.5 MHz，对得上。产品页终端电容 600 pF，对得上。产品页没有写反向电压、功耗、工作温度、贮存温度、表面取向和温度系数。索引暗电流写成 100000 pA，对得上最大 100 nA。索引终端电容写成 --。产品页规格表也没有写封装。索引封装的值写成 Glass，显示写成 Glass epoxy。手册正文写 mounted on a PC board。外形图产品页资源名是 KPINA0122.svg，手册图号是 KPINA0122EC，资源名没有印 EC。" +
          placeS14536,
      ]),
      page("S14537-320", "2026-08", part("S14537-320"), [
        s14537Page +
          "页面标题和 og:title 写成 Si PIN photodiode S14537-320，型号和竖线之间有一个空格。aria-label 写 Si PIN photodiode S14537-320。一级标题写 S14537-320。正文仍写 The S14537 series。",
        s14537Spec +
          "芯片厚度 320 ± 15 μm，± 是 U+00B1。全耗尽电压最大 100 V。暗电流最大 50 nA。截止频率 8 MHz。终端电容 300 pF。" +
          s14537Outline +
          s14536Docs,
        `${indexIntro}这一行是第 166 行，newState 是 false。productName 写 Si PIN photodiode。productExp 与二级标题相同，写 Si detectors for high-energy particles。thumbAlt 写 S14537 product photo。缩略图文件名是 k_s14537_pp_xx.jpg。typeNameSort 写成 S14537-0320。类型的值写成 For high-energy，显示写成 For high-energy particles。method 里的类型值写成 For high-energy particles。感光面积 28.1 × 28.1，× 是 U+00D7。光谱范围的值和显示都是 --。光灵敏度的值和显示都是 --。暗电流 50000 pA。上升时间是 --。截止频率 8 MHz。终端电容的值和显示都是 --。噪声等效功率的值和显示都是 --。封装的值写成 Glass，显示写成 Glass epoxy。封装类别 Unsealed。冷却 Non-cooled。手册标 284 KB。索引地址 ${index}。联系地址末尾没有 .html。另外两只放在同一页。产品页规格表没有封装，也没有封装类别和冷却。产品页暗电流写成 50 nA。产品页终端电容写成 300 pF。`,
        s14537SheetLead +
          "结构表这一只芯片厚度 320 ± 15 μm。反向电压 120 V，符号写成 VR。全耗尽电压典型 60 V、最大 100 V。暗电流条件 VR=VD，典型 5 nA、最大 50 nA。截止频率 8 MHz。终端电容条件 f=10 kHz，300 pF。外形图表里这一只 A 是 1.9。产品页芯片厚度 320 ± 15 μm，对得上。产品页全耗尽电压只写最大 100 V，没有写典型 60 V。产品页暗电流只写最大 50 nA，没有写典型 5 nA。产品页截止频率 8 MHz，对得上。产品页终端电容 300 pF，对得上。产品页没有写反向电压、功耗、工作温度、贮存温度、表面取向和温度系数。索引暗电流写成 50000 pA，对得上最大 50 nA。索引终端电容写成 --。产品页规格表也没有写封装。索引封装的值写成 Glass，显示写成 Glass epoxy。手册正文写 mounted on a PC board。外形图产品页资源名是 KPINA0122.svg，手册图号是 KPINA0122EC，资源名没有印 EC。" +
          placeS14536,
      ]),
      page("S14537-500", "2026-08", part("S14537-500"), [
        s14537Page +
          "页面标题和 og:title 写成 Si PIN photodiode S14537-500，型号和竖线之间有一个空格。aria-label 写 Si PIN photodiode S14537-500。一级标题写 S14537-500。正文仍写 The S14537 series。",
        s14537Spec +
          "芯片厚度 500 ± 15 μm，± 是 U+00B1。全耗尽电压最大 170 V。暗电流最大 100 nA。截止频率 10 MHz。终端电容 190 pF。" +
          s14537Outline +
          s14536Docs,
        `${indexIntro}这一行是第 167 行，newState 是 false。productName 写 Si PIN photodiode。productExp 与二级标题相同，写 Si detectors for high-energy particles。thumbAlt 写 S14537 product photo。缩略图文件名是 k_s14537_pp_xx.jpg。typeNameSort 写成 S14537-0500。类型的值写成 For high-energy，显示写成 For high-energy particles。method 里的类型值写成 For high-energy particles。感光面积 28.1 × 28.1，× 是 U+00D7。光谱范围的值和显示都是 --。光灵敏度的值和显示都是 --。暗电流 100000 pA。上升时间是 --。截止频率 10 MHz。终端电容的值和显示都是 --。噪声等效功率的值和显示都是 --。封装的值写成 Glass，显示写成 Glass epoxy。封装类别 Unsealed。冷却 Non-cooled。手册标 284 KB。索引地址 ${index}。联系地址末尾没有 .html。下一行是第 168 行，S14605。它用 s14605_kpin1091e.pdf，是别的前缀。产品页规格表没有封装，也没有封装类别和冷却。产品页暗电流写成 100 nA。产品页终端电容写成 190 pF。`,
        s14537SheetLead +
          "结构表这一只芯片厚度 500 ± 15 μm。反向电压 200 V，符号写成 VR。全耗尽电压典型 100 V、最大 170 V。暗电流条件 VR=VD，典型 10 nA、最大 100 nA。截止频率 10 MHz。终端电容条件 f=10 kHz，190 pF。外形图表里这一只 A 是 2.1。产品页芯片厚度 500 ± 15 μm，对得上。产品页全耗尽电压只写最大 170 V，没有写典型 100 V。产品页暗电流只写最大 100 nA，没有写典型 10 nA。产品页截止频率 10 MHz，对得上。产品页终端电容 190 pF，对得上。产品页没有写反向电压、功耗、工作温度、贮存温度、表面取向和温度系数。索引暗电流写成 100000 pA，对得上最大 100 nA。索引终端电容写成 --。产品页规格表也没有写封装。索引封装的值写成 Glass，显示写成 Glass epoxy。手册正文写 mounted on a PC board。外形图产品页资源名是 KPINA0122.svg，手册图号是 KPINA0122EC，资源名没有印 EC。" +
          placeS14536,
      ]),
    ],
  },

  {
    id: "s14605",
    date: "2022-03",
    companyId: "hamamatsu",
    category: "product",
    title: "S14605：滨松直接辐射探测大面积 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s14605_kpin1091e.pdf。末页写 Information described in this material is current as of March 2022。最后一行写 Cat. No. KPIN1091E02 Mar. 2022 DN，记为约 2022 年 3 月。索引 newState 是 false，是第 168 行。",
    applications: [],
    technologies: [],
    models: [
      page("S14605", "2022-03", part("S14605"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 写成 Si PIN photodiode S14605，型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。efficiency. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。各条特性之间也是连字符，连字符前后都没有空格。原文把 large-area 写成 large large-area，large 写了两遍，第二遍带连字符。可见正文也写成 large large-area。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Large-area Si PIN photodiode for direct radiation detection。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S14605 is an unsealed type large large-area Si PIN photodiode for direct radiation detection. It can detect high-energy radiation with high efficiency.。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。四条写 High quantum efficiency、High energy resolution、Low capacitance、Depletion layer: 0.5 mm。产品页没有写应用栏。下载标 404 KB/PDF。aria-label 写 Si PIN photodiode S14605。主图 src 写成 k_s14605_pp_xx.jpg.thumb.252.252.jpg。alt 写 S14605 product photo。没有图注。锚点是 Notice、Specifications、Photosensitivity vs. X-ray energy (theoretical value)、Dimensional outline (unit: mm) 和 Related documents。Notice 正文写 The chip of this product is not sealed and is exposed. 下一行写 Parts such as electrodes on the chip are not protected by an enclosure or window and so require especially strict care during handling compared to ordinary products. 再下一行写 Before using this product, always read “Precautions / Unsealed products” described below.。引号是弯引号，“ 是 U+201C，” 是 U+201D。这段后面多一个 </p>。产品页没有相关产品。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。" +
          "一级标题写 S14605。",
        "规格表感光面积 9.0 × 9.0 mm，× 是 U+00D7，两边有空格。封装 Ceramic。封装类别 Unsealed。冷却 Non-cooled。反向电压最大 150 V。暗电流最大 30000 pA。截止频率典型 20 MHz。终端电容典型 25 pF。没有光谱范围，没有光灵敏度，没有上升时间，也没有噪声等效功率。" +
          s14605Measure +
          "灵敏度图是 svg，data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_02_Characteristic Chart/KPINB0436EA.svg。目录名是 03_02_Characteristic Chart。coreimg 文件名写成小写 kpinb0436ea.svg，时间戳 1635494174301。灵敏度图没有 alt。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KPINA0124EA.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kpina0124ea.svg，时间戳 1635494682280。外形图没有 alt。" +
          s14605Docs,
        `${indexIntro}这一行是第 168 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Large-area Si PIN photodiode for direct radiation detection。产品页二级标题也是这一句。thumbAlt 写 S14605 product photo。缩略图文件名是 k_s14605_pp_xx.jpg。typeNameSort 写成 S14605。类型的值写成 For direct radiation，显示写成 For direct radiation detection。method 里的类型值写成 For direct radiation detection。感光面积 9.0 × 9.0，× 是 U+00D7。光谱范围的值和显示都是 --。光灵敏度的值和显示都是 --。暗电流 30000 pA。上升时间是 --。截止频率 20 MHz。终端电容 25 pF。噪声等效功率的值和显示都是 --。封装 Ceramic。封装类别 Unsealed。冷却 Non-cooled。手册标 404 KB。索引地址 ${index}。联系地址末尾没有 .html。下一行是第 169 行，S15137。它用 s15137_kpin1093e.pdf，是别的前缀。`,
        s14605SheetLead +
          "产品页暗电流只写最大 30000 pA，对得上手册最大 30 nA，没有写典型 8 nA。产品页测量条件把暗电流写成 VR=100 mV。手册写成 VR=100 V。产品页截止频率 20 MHz，对得上典型值。手册截止频率条件还写了 VR=100 V、RL=50 Ω、λ=780 nm 和 -3 dB。产品页测量条件没有写截止频率。产品页终端电容只写典型 25 pF，没有写最大 40 pF，条件 VR=100 V, f=10 kHz，对得上。产品页反向电压 150 V，对得上。产品页感光面积写成 9.0 × 9.0 mm。手册结构表写成 9 × 9 mm。手册外形图写成 9 × 9。产品页没有写光谱范围和光灵敏度。手册也没有光谱范围和光灵敏度表值。产品页封装写 Ceramic，封装类别写 Unsealed。手册封装写 Ceramic，窗材料写 None。产品页没有写耗尽层厚度、窗材料、工作温度和贮存温度。手册耗尽层厚度 0.5 mm。产品页特性写 Depletion layer: 0.5 mm。灵敏度图产品页资源名是 KPINB0436EA.svg，对得上图号 KPINB0436EA。外形图产品页资源名是 KPINA0124EA.svg，对得上图号 KPINA0124EA。" +
          placeS14605,
      ]),
    ],
  },

  {
    id: "s15137",
    date: "2023-02",
    companyId: "hamamatsu",
    category: "product",
    title: "S15137：滨松可见到红外光度测量 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s15137_kpin1093e.pdf。末页写 Information described in this material is current as of February 2023。最后一行写 Cat. No. KPIN1093E03 Feb. 2023 DN，记为约 2023 年 2 月。索引 newState 是 false，是第 169 行。",
    applications: [],
    technologies: [],
    models: [
      page("S15137", "2023-02", part("S15137"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 写成 Si PIN photodiode S15137，型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。easier. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。第一条特性后面是一个空格再接连字符。后面各条特性之间也是连字符，连字符前后都没有空格。原文把 λ=1.06 µm 写成 λ=1.06  µm，1.06 和 µm 之间有两个空格。µ 是 U+00B5。φ 是 U+03C6。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Si photodiode for visible to infrared photometry。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S15137 is a Si PIN photodiode developed for YAG lasers (1.06 µm). The photosensitivity at 1.06 µm is 0.57 A/W (typ.), which is about 1.5 times higher than that of previous products. The PIN structure allows high-speed response and low capacitance. The photosensitive area is as large as φ5 mm, making optical axis alignment easier.。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。五条写 High sensitivity in infrared region: 0.57 A/W (λ=1.06 µm)、High-speed response: tr=12.5 ns (VR=100 V)、Low capacitance: Ct=10 pF (VR=100 V)、Large photosensitive area: φ5 mm、High reliability: TO-8 metal package。上升时间和电容这两条的 R 写成下标。产品页没有写应用栏。下载标 560 KB/PDF。aria-label 写 Si PIN photodiode S15137。主图 src 写成 k_s3759_pp_xx.jpg.thumb.252.252.jpg。alt 写 Si photodiode product photo。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents。产品页没有 Notice。产品页没有相关产品。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。" +
          "一级标题写 S15137。",
        "规格表感光面积 φ5.0 mm，φ 是 U+03C6。封装 Metal。封装类别 TO-8。冷却 Non-cooled。反向电压最大 150 V。光谱范围 360 to 1120 nm。峰值 1000 nm。光灵敏度典型 0.57 A/W。暗电流最大 10000 pA。上升时间典型 0.0125 μs，μ 是 U+03BC。终端电容典型 10 pF。没有截止频率，也没有噪声等效功率。" +
          s15137Measure +
          "光谱图是 svg，data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_15_new_Product_graph_svg/KPINB0443EB.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kpinb0443eb.svg，时间戳 1739423519201。光谱图没有 alt。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/kpina0092eb.svg，文件名是小写。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kpina0092eb.svg，时间戳 1635494525008。外形图没有 alt。" +
          s15137Docs,
        `${indexIntro}这一行是第 169 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Si photodiode for visible to infrared photometry。产品页二级标题也是这一句。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s3759_pp_xx.jpg。typeNameSort 写成 S15137。类型的值写成 For YAG laser，显示写成 For YAG laser detection。method 里的类型值写成 For YAG laser detection。感光面积 φ5.0，φ 是 U+03C6。光谱范围的值写成 360 to 1120，显示才补上 nm。光灵敏度 0.57 A/W。暗电流 10000 pA。上升时间的值写成 0.0125，显示写成 0.0125 μs，μ 是 U+03BC。截止频率是 --。终端电容 10 pF。噪声等效功率的值和显示都是 --。封装 Metal。封装类别 TO-8。冷却 Non-cooled。手册标 560 KB。索引地址 ${index}。联系地址末尾没有 .html。下一行是第 170 行，S15193。它用 s13773_s15193_kpin1088e.pdf，是别的前缀。`,
        s15137SheetLead +
          "产品页暗电流只写最大 10000 pA，对得上手册最大 10 nA，没有写典型 1 nA。产品页光灵敏度只写典型 0.57 A/W，没有写最小 0.51 A/W。产品页测量条件把光灵敏度写成 λ=1060 nm。手册写成 λ=1.06 µm。产品页上升时间写成 0.0125 μs，对得上手册 12.5 ns。手册上升时间条件还写了 VR=100 V、RL=50 Ω、λ=1.06 µm 和 10 to 90%。产品页测量条件把波长写成 1060 nm，把 10 to 90% 写成 10 ～ 90%。产品页终端电容 10 pF，条件 VR=100 V, f=10 kHz，对得上。产品页反向电压 150 V，对得上。产品页感光面积写成 φ5.0 mm。手册结构表写成 ϕ5.0 mm。手册外形图写成 ϕ5.0。产品页光谱范围 360 to 1120 nm，峰值 1000 nm，对得上。产品页封装写 Metal，封装类别写 TO-8。手册封装写 TO-8，窗材料写 Borosilicate glass。产品页没有写窗材料、工作温度和贮存温度。产品页没有写短路电流和温度系数。手册短路电流典型 22 µA。手册温度系数 1.15 times/°C。光谱图产品页资源名是 KPINB0443EB.svg，对得上图号 KPINB0443EB。外形图产品页资源名是 kpina0092eb.svg，手册图号是 KPINA0092EB。" +
          placeS15137,
      ]),
    ],
  },

  {
    id: "s15193",
    date: "2019-11",
    companyId: "hamamatsu",
    category: "product",
    title: "S15193：滨松近红外增强表面贴装 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s13773_s15193_kpin1088e.pdf。末页写 The content of this document is current as of November 2019。最后一行写 Cat. No. KPIN1088E05 Nov. 2019 DN，记为约 2019 年 11 月。索引 newState 是 false，是第 170 行。",
    applications: ["auto"],
    technologies: [],
    models: [
      page("S15193", "2019-11", s15193PageUrl, [
        "产品页没有写发布日期。索引 detailUrl 仍写硅光电二极管路径，打开后以 302 跳到 https://www.hamamatsu.com/us/en/product/optical-sensors/distance-position-sensor/lidar-sensor/si-photodiode-for-lidar/S15193.html 。这一页用跳转后的产品页。导语写 Si PIN photodiode。页面标题和 og:title 写成 Si PIN photodiode S15193，型号和竖线之间有一个空格。keywords 写 Si photodiodes,Si photodiodes for LiDAR，逗号后面没有空格，末尾没有空格。name=\"description\" 和 og:description 是同一句。monitoring. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。第一条特性后面是一个空格再接连字符。后面各条特性之间也是连字符，连字符前后都没有空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Surface mount type, high-speed Si photodiode。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S15193 is a Si PIN photodiode with sensitivities in the visible to near infrared range and is compatible with lead-free solder reflow. The S13773 features high-speed response while the S15193 features improved near infrared sensitivity. They are suitable for distance measurement laser monitoring.。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。三条写 High sensitivity in the near IR region: 0.64 A/W (λ=920 nm)、Surface mount type、High reliability (wide temperature range)。产品页没有写应用栏。下载标 1.1 MB/PDF。aria-label 写 Si PIN photodiode S15193。主图 src 写成 k_s13773_pp_xx.jpg.thumb.252.252.jpg。alt 写 Si photodiode product photo。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents，没有 Notice。相关产品列出 Si PIN photodiode S13773，链接走 lidar-sensor 路径。相关产品图 src 写成 k_s13773_pp_xx.jpg，没有 .thumb.252.252。alt 写 Si photodiode product photo。S13773 已经单独成页，前缀不同，不放进这一页。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。面包屑同时列出 Distance & position sensors、LiDAR sensors、Si photodiodes for LiDAR，以及 Photodiodes、Si photodiodes。LiDAR 索引 https://www.hamamatsu.com/us/en/product/optical-sensors/distance-position-sensor/lidar-sensor/si-photodiode-for-lidar.html 的一级标题写 Si photodiodes for LiDAR。说明写 Our silicon PIN photodiodes are cost-effective, high-speed detectors with high sensitivity in the visible and NIR regions. Standard products are automotive-grade, meeting the reliability requirements for high temperature environments. Specific detectors can be customized to meet unique automotive LiDAR market requirements, such as element size, gap size, and coating material.。meta description 只写到 automotive-grade.，没有后面两句。这一行是 LiDAR 索引第 2 行，newState 是 false。LiDAR 索引比硅光电二极管索引多了峰值、元素数和反向电压，没有噪声等效功率。峰值 920 nm。元素数 1。反向电压 20 V。暗电流 500 pA。截止频率 100 MHz。终端电容 2 pF。上升时间是 --。" +
          "一级标题写 S15193。",
        "规格表感光面积 φ0.8 mm，φ 是 U+03C6。元素数 1。封装 Glass epoxy。冷却 Non-cooled。反向电压最大 20 V。光谱范围 380 to 1000 nm。峰值 920 nm。光灵敏度典型 0.64 A/W。暗电流最大 500 pA。没有上升时间。截止频率典型 100 MHz。终端电容典型 2 pF。噪声等效功率典型 9.2×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格，× 是 U+00D7。" +
          s15193Measure +
          "光谱图是 svg，data-asset 写成 kpin0406ec.svg，全部小写，没有印 B。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成 kpin0406ec.svg，时间戳 1635494719308。光谱图没有 alt。外形图 data-asset 写成 KPINA0119EB.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kpina0119eb.svg，时间戳 1635494587708。外形图没有 alt。" +
          s13773Docs,
        `${indexIntro}这一行是第 170 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Surface mount type, high-speed Si photodiode。产品页二级标题也是这一句。thumbAlt 写 Si photodiode product photo。缩略图文件名是 k_s13773_pp_xx.jpg。typeNameSort 写成 S15193。类型的值和显示都写成 --。感光面积的值写成 φ0.8，φ 是 U+03C6，显示写成 φ0.8 mm。光谱范围 380 to 1000。光灵敏度 0.64 A/W。暗电流 500 pA。上升时间是 --。截止频率 100 MHz。终端电容 2 pF。噪声等效功率的值写成 9.2×10<sup>-15</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装的值写成 Glass，显示写成 Glass epoxy。封装类别的值写成 Surface mount，显示写成 Surface mount type。冷却 Non-cooled。手册标 1.1 MB。索引地址 ${index}。联系地址末尾没有 .html。下一行是第 171 行，S15289-33。它用 s15289-33_kspd1090e.pdf，是别的前缀。`,
        s15193SheetLead +
          "产品页光灵敏度 0.64 A/W，对得上典型值，没有写最小 0.6 A/W。产品页暗电流只写最大 500 pA，没有写典型 10 pA。产品页截止频率 100 MHz，对得上。手册截止频率条件还写了 λ=830 nm、RL=50 Ω 和 -3 dB。产品页终端电容只写典型 2 pF，没有写最大 3 pF。产品页测量条件把终端电容频率写成 f=10 MHz。手册电特性表写成 f=10 kHz。手册终端电容图写成 f=1 MHz。产品页测量条件把 λ=830 nm 写在 Terminal capacitance 后面，截止频率条件没有写波长。产品页峰值 920 nm、反向电压 20 V、感光面积 φ0.8 mm，对得上。产品页光谱范围写成 380 to 1000 nm。手册光谱范围典型 380 to 1000 nm，最小和最大是横线。产品页封装写 Glass epoxy。手册封装也写 Glass epoxy，窗材料写 Silicone resin。索引封装的值写成 Glass。产品页规格表没有封装类别，索引写 Surface mount type。产品页没有写窗材料、工作温度、贮存温度和焊接条件。产品页噪声等效功率写成 9.2×10<sup>-15</sup>。手册写成 9.2 × 10-15，最大 6.9 × 10-14。索引噪声等效功率写成 9.2×10<sup>-15</sup>。光谱图产品页资源名是 kpin0406ec.svg，手册图号是 KPINB0406EC，资源名没有印 B。外形图产品页资源名是 KPINA0119EB.svg，对得上图号 KPINA0119EB。" +
          placeS15193,
      ]),
    ],
  },

  {
    id: "s15289-33",
    date: "2022-03",
    companyId: "hamamatsu",
    category: "product",
    title: "S15289-33：滨松高紫外耐受背照式 CSP 硅光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s15289-33_kspd1090e.pdf。末页写 Information described in this material is current as of March 2022。最后一行写 Cat. No. KSPD1090E05 Mar. 2022 DN，记为约 2022 年 3 月。索引 newState 是 false，是第 171 行。",
    applications: [],
    technologies: [],
    models: [
      page("S15289-33", "2022-03", part("S15289-33"), [
        "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 写成 Si photodiode S15289-33，型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。side. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。各条特性之间也是连字符，连字符前后都没有空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：High UV resistant and back-illuminated Si photodiode with CSP structure。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S15289-33 is a back-illuminated type Si photodiode that has achieved high reliability for monitoring ultraviolet light. It exhibits low sensitivity deterioration under UV light irradiation and is suitable for applications such as monitoring intense UV light sources. It is designed with minimal dead space around the product. This makes it possible to arrange multiple products side by side.。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。三条写 High sensitivity in UV region、High reliability in UV light irradiation、Compatible with lead-free solder reflow。产品页特性没有写 QE=75% 和 λ=200 nm。产品页没有写应用栏。下载标 746 KB/PDF。aria-label 写 Si photodiode S15289-33。主图 src 写成 k_s15289-33_pp_xx.jpg.thumb.252.252.jpg。alt 写 S15289-33 product photo。没有图注。锚点是 Notice、Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents。Notice 正文写 The chip of this product is not sealed and is exposed. 下一行写 Parts such as electrodes on the chip are not protected by an enclosure or window and so require especially strict care during handling compared to ordinary products. 再下一行写 Before using this product, always read “Precautions / Unsealed products” described below.。引号是弯引号，“ 是 U+201C，” 是 U+201D。这段后面多一个 </p>。产品页没有相关产品。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。" +
          "一级标题写 S15289-33。",
        "规格表感光面积 2.5 × 2.5 mm，× 是 U+00D7，两边有空格。封装 Glass epoxy。封装类别 Unsealed，这一行印了两次。冷却 Non-cooled。反向电压最大 10 V。光谱范围 190 to 1100 nm。峰值 1000 nm。光灵敏度典型 0.54 A/W。暗电流最大 300 pA。上升时间典型 30 μs，μ 是 U+03BC。终端电容典型 70 pF。噪声等效功率典型 7.6×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。没有截止频率。" +
          s15289Measure +
          "光谱图是 svg，data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_15_new_Product_graph_svg/kspdb0394ea.svg，文件名是小写。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kspdb0394ea.svg，时间戳 1635494743391。光谱图没有 alt。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KSPDA0222EA.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0222ea.svg，时间戳 1635494691036。外形图没有 alt。" +
          s15289Docs,
        `${indexIntro}这一行是第 171 行，newState 是 false。productName 写 Si photodiode。productExp 写 High UV resistant and back-illuminated Si photodiode with CSP structure。产品页二级标题也是这一句。thumbAlt 写 S15289-33 product photo。缩略图文件名是 k_s15289-33_pp_xx.jpg。typeNameSort 写成 S15289-0033。类型的值和显示都写成 --。感光面积 2.5 × 2.5，× 是 U+00D7。光谱范围的值写成 190 to 1100，显示才补上 nm。光灵敏度 0.54 A/W。暗电流 300 pA。上升时间的值写成 30，显示写成 30 μs，μ 是 U+03BC。截止频率是 --。终端电容 70 pF。噪声等效功率的值写成 7.6×10<sup>-15</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装的值写成 Glass，显示写成 Glass epoxy。封装类别 Unsealed。冷却 Non-cooled。手册标 746 KB。索引地址 ${index}。联系地址末尾没有 .html。下一行是第 172 行，S16008-33。它用 s16008_series_kspd1091e.pdf，是别的前缀。`,
        s15289SheetLead +
          "产品页光灵敏度只写典型 0.54 A/W，对得上手册 λ=λp 典型值。产品页测量条件把光灵敏度写成 λ=1000 nm。手册写成 λ=λp，峰值也是 1000 nm。产品页没有写 λ=200 nm 的 0.12 A/W。产品页暗电流只写最大 300 pA，没有写典型 10 pA。产品页上升时间 30 μs，对得上典型值。手册上升时间条件还写了 VR=0 V、RL=1 kΩ、λ=409 nm 和 10 to 90%。产品页测量条件没有写上升时间。产品页终端电容只写典型 70 pF，没有写最大 100 pF。产品页测量条件把终端电容频率写成 f=10 kH。手册写成 f=10 kHz。产品页噪声等效功率写成 7.6×10<sup>-15</sup>。手册写成 7.6 × 10-15。产品页峰值 1000 nm、反向电压 10 V、感光面积 2.5 × 2.5 mm，对得上。产品页光谱范围写成 190 to 1100 nm。手册光谱范围典型 190 to 1100 nm，最小和最大是横线。产品页封装写 Glass epoxy，封装类别写 Unsealed。手册封装写 Glass epoxy，窗材料写 None。产品页没有写封装尺寸、芯片尺寸、窗材料、工作温度、贮存温度和焊接温度。手册封装尺寸 3×3 mm，芯片尺寸 2.8 × 2.8 mm。产品页没有写短路电流、温度系数和分流电阻。手册短路电流典型 4.4 µA。手册温度系数 1.15 times/°C。手册分流电阻典型 1 GΩ。光谱图产品页资源名是 kspdb0394ea.svg，手册图号是 KSPDB0394EA，字母改成小写。外形图产品页资源名是 KSPDA0222EA.svg，对得上图号 KSPDA0222EA。" +
          placeS15289,
      ]),
    ],
  },

  {
    id: "s16008",
    date: "2026-03",
    companyId: "hamamatsu",
    category: "product",
    title: "S16008：滨松可见到近红外表面贴装硅光电二极管",
    summary:
      "产品页没有写发布日期。三只共用这一页。手册文件名是 s16008_series_kspd1091e.pdf。末页写 Information described in this material is current as of March 2026。目录号和日期分成两行，写 Cat. No. KSPD1091E09 和 Mar. 2026 DN，记为约 2026 年 3 月。索引 newState 都是 false，是第 172 行到第 174 行。",
    applications: [],
    technologies: [],
    models: [
      page("S16008-33", "2026-03", part("S16008-33"), [
        s16008Page +
          "页面标题和 og:title 写成 Si photodiode S16008-33，型号和竖线之间有一个空格。name=\"description\" 写成 The S16008-33 is a surface mount type Si photodiode，正文仍写 The S16008 series。aria-label 写 Si photodiode S16008-33。主图 src 写成 k_s16008-33_pp_xx.jpg.thumb.252.252.jpg。alt 写 S16008-33 product photo。相关产品列出 Si photodiode S2387-33R 和 Si photodiode S16008-66。相关产品图 src 写成 k_s1227-33br_s1337-33br_s12915-33r_pp_xx.jpg 和 k_s16008-66_pp_xx.jpg，没有 .thumb.252.252。S2387 已经单独成页。S16008-66 放在同一页。一级标题写 S16008-33。",
        s16008Spec +
          "感光面积 2.4 × 2.4 mm，× 是 U+00D7。暗电流最大 5 pA。上升时间典型 1.5 μs，μ 是 U+03BC。终端电容典型 700 pF。噪声等效功率典型 9.0×10<sup>-16</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s16008Measure +
          s16008Graph +
          "外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KSPDA0223.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0223.svg，时间戳 1684905520289。外形图没有 alt。" +
          s16008Docs,
        `${indexIntro}这一行是第 172 行，newState 是 false。productName 写 Si photodiode。productExp 写 Si photodiode for visible to near infrared region。产品页二级标题也是这一句。thumbAlt 写 S16008-33 product photo。缩略图文件名是 k_s16008-33_pp_xx.jpg。typeNameSort 写成 S16008-0033。类型的值和显示都写成 --。感光面积 2.4 × 2.4，× 是 U+00D7。光谱范围的值写成 380 to 1100，显示才补上 nm。光灵敏度 0.64 A/W。暗电流 5 pA。上升时间的值写成 1.5，显示写成 1.5 μs，μ 是 U+03BC。截止频率是 --。终端电容 700 pF。噪声等效功率的值写成 9.0×10<sup>-16</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装的值写成 Glass，显示写成 Glass epoxy。封装类别的值写成 Surface mount，显示写成 Surface mount type。冷却 Non-cooled。手册标 570 KB。索引地址 ${index}。联系地址末尾没有 .html。另外两只 S16008-66 和 S16008-1010 放在同一页。`,
        s16008SheetLead +
          "结构表这一只感光面积 2.4 × 2.4 mm。暗电流典型 0.01 pA、最大 5 pA。上升时间 1.5 µs。终端电容 0.7 nF。噪声等效功率写成 9.0 × 10-16。分流电阻最小 2 GΩ、典型 50 GΩ。产品页光灵敏度写成 0.64 A/W，对得上手册 640 mA/W。产品页暗电流只写最大 5 pA，没有写典型 0.01 pA。产品页上升时间 1.5 μs，对得上。产品页终端电容写成 700 pF，对得上手册 0.7 nF。产品页噪声等效功率写成 9.0×10<sup>-16</sup>。产品页测量条件把终端电容频率写成 f=10 kHz。手册写成 f=1 MHz。产品页没有写反向电压、窗材料、工作温度、贮存温度、焊接温度、温度系数和分流电阻。手册反向电压 30 V。光谱图产品页资源名是 kspdb0407eb,0.svg，手册图号是 KSPDB0407EB。外形图产品页资源名是 KSPDA0223.svg，手册图号是 KSPDA0223ED，资源名没有印 ED。" +
          placeS16008,
      ]),
      page("S16008-66", "2026-03", part("S16008-66"), [
        s16008Page +
          "页面标题和 og:title 写成 Si photodiode S16008-66，型号和竖线之间有一个空格。name=\"description\" 写成 The S16008 series。aria-label 写 Si photodiode S16008-66。主图 src 写成 k_s16008-66_pp_xx.jpg.thumb.252.252.jpg。alt 写 S16008-66 product photo。相关产品列出 Si photodiode S2387-66R 和 Si photodiode S16008-33。相关产品图 src 写成 k_s1227-66br_s1337-66br_s12915-66r_pp_xx.jpg 和 k_s16008-33_pp_xx.jpg，没有 .thumb.252.252。S2387 已经单独成页。S16008-33 放在同一页。一级标题写 S16008-66。",
        s16008Spec +
          "感光面积 5.8 × 5.8 mm，× 是 U+00D7。暗电流最大 50 pA。上升时间典型 9.0 μs，μ 是 U+03BC。终端电容典型 4000 pF。噪声等效功率典型 2.0×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s16008Measure +
          s16008Graph +
          "外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KSPDA0224.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0224.svg，时间戳 1739423646462。外形图没有 alt。" +
          s16008Docs,
        `${indexIntro}这一行是第 173 行，newState 是 false。productName 写 Si photodiode。productExp 写 Si photodiode for visible to near infrared region。产品页二级标题也是这一句。thumbAlt 写 S16008-66 product photo。缩略图文件名是 k_s16008-66_pp_xx.jpg。typeNameSort 写成 S16008-0066。类型的值和显示都写成 --。感光面积 5.8 × 5.8，× 是 U+00D7。光谱范围的值写成 380 to 1100，显示才补上 nm。光灵敏度 0.64 A/W。暗电流 50 pA。上升时间的值写成 9.0，显示写成 9.0 μs，μ 是 U+03BC。截止频率是 --。终端电容 4000 pF。噪声等效功率的值写成 2.0×10<sup>-15</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装的值写成 Glass，显示写成 Glass epoxy。封装类别的值写成 Surface mount，显示写成 Surface mount type。冷却 Non-cooled。手册标 570 KB。索引地址 ${index}。联系地址末尾没有 .html。另外两只放在同一页。`,
        s16008SheetLead +
          "结构表这一只感光面积 5.8 × 5.8 mm。暗电流典型 0.1 pA、最大 50 pA。上升时间 9 µs。终端电容 4 nF。噪声等效功率写成 2.0 × 10-15。分流电阻最小 0.2 GΩ、典型 10 GΩ。产品页光灵敏度写成 0.64 A/W，对得上手册 640 mA/W。产品页暗电流只写最大 50 pA，没有写典型 0.1 pA。产品页上升时间写成 9.0 μs。手册写成 9 µs。产品页终端电容写成 4000 pF，对得上手册 4 nF。产品页噪声等效功率写成 2.0×10<sup>-15</sup>。产品页测量条件把终端电容频率写成 f=10 kHz。手册写成 f=1 MHz。产品页没有写反向电压、窗材料、工作温度、贮存温度、焊接温度、温度系数和分流电阻。手册反向电压 30 V。光谱图产品页资源名是 kspdb0407eb,0.svg，手册图号是 KSPDB0407EB。外形图产品页资源名是 KSPDA0224.svg，手册图号是 KSPDA0224EC，资源名没有印 EC。" +
          placeS16008,
      ]),
      page("S16008-1010", "2026-03", part("S16008-1010"), [
        s16008Page +
          "页面标题和 og:title 写成 Si photodiode S16008-1010，型号和竖线之间有一个空格。name=\"description\" 写成 The S16008 series。aria-label 写 Si photodiode S16008-1010。主图 src 写成 k_s16008-1010_pp_xx.jpg.thumb.252.252.jpg。alt 写 S16008-1010 product photo。相关产品只列出 Si photodiode S2387-1010R。相关产品图 src 写成 k_s1227-1010br_s1337-1010br_s12915-1010r_pp_xx.jpg，没有 .thumb.252.252。S2387 已经单独成页。一级标题写 S16008-1010。",
        s16008Spec +
          "感光面积 10 × 10 mm，× 是 U+00D7。暗电流最大 200 pA。上升时间典型 29 μs，μ 是 U+03BC。终端电容典型 13 nF。噪声等效功率典型 2.8×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s16008Measure +
          s16008Graph +
          "外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KSPDA0230.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0230.svg，时间戳 1739423668676。外形图没有 alt。" +
          s16008Docs,
        `${indexIntro}这一行是第 174 行，newState 是 false。productName 写 Si photodiode。productExp 写 Si photodiode for visible to near infrared region。产品页二级标题也是这一句。thumbAlt 写 S16008-1010 product photo。缩略图文件名是 k_s16008-1010_pp_xx.jpg。typeNameSort 写成 S16008-1010。类型的值和显示都写成 --。感光面积 10 × 10，× 是 U+00D7。光谱范围的值写成 380 to 1100，显示才补上 nm。光灵敏度 0.64 A/W。暗电流 200 pA。上升时间的值写成 29，显示写成 29 μs，μ 是 U+03BC。截止频率是 --。终端电容的值写成 13，显示写成 13 nF。噪声等效功率的值写成 2.8×10<sup>-15</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装的值写成 Glass，显示写成 Glass epoxy。封装类别的值写成 Surface mount，显示写成 Surface mount type。冷却 Non-cooled。手册标 570 KB。索引地址 ${index}。联系地址末尾没有 .html。下一行是第 175 行，S16014-220。它用 s12742_series_kspd1082e.pdf，是别的前缀。`,
        s16008SheetLead +
          "结构表这一只感光面积 10 × 10 mm。暗电流典型 0.5 pA、最大 200 pA。上升时间 29 µs。终端电容 13 nF。噪声等效功率写成 2.8 × 10-15。分流电阻最小 0.05 GΩ、典型 5 GΩ。产品页光灵敏度写成 0.64 A/W，对得上手册 640 mA/W。产品页暗电流只写最大 200 pA，没有写典型 0.5 pA。产品页上升时间 29 μs，对得上。产品页终端电容 13 nF，对得上。产品页噪声等效功率写成 2.8×10<sup>-15</sup>。产品页测量条件把终端电容频率写成 f=10 kHz。手册写成 f=1 MHz。产品页没有写反向电压、窗材料、工作温度、贮存温度、焊接温度、温度系数和分流电阻。手册反向电压 30 V。光谱图产品页资源名是 kspdb0407eb,0.svg，手册图号是 KSPDB0407EB。外形图产品页资源名是 KSPDA0230.svg，手册图号是 KSPDA0230EB，资源名没有印 EB。" +
          placeS16008,
      ]),
    ],
  },

  {
    id: "s16014-220",
    date: "2025-02",
    companyId: "hamamatsu",
    category: "product",
    title: "S16014-220：滨松 220 nm 单色滤光 TO-18 硅光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s12742_series_kspd1082e.pdf。末页写 Information described in this material is current as of February 2025。最后一行写 Cat. No. KSPD1082E08 Feb. 2025 DN，记为约 2025 年 2 月。索引 newState 是 false，是第 175 行。",
    applications: [],
    technologies: [],
    models: [
      page("S16014-220", "2025-02", part("S16014-220"), [
        "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 写成 Si photodiode  S16014-220，photodiode 和型号之间有两个空格，型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。这一页没有 name=\"description\"。og:description 是空标签，没有 content。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Photodiode with band-pass filter for monochromatic light (220 nm) detection。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 S16014-220 is a photodiode that has a built-in band-pass filter and is sensitive only to monochromatic light. The peak wavelength is 220 nm typ. The spectral response width is extremely narrow at 11 nm (FWHM), allowing accurate photometry without any effects of stray light. It can be customized to support other peak sensitivity wavelength such as 340 nm and 560 nm.。wavelength 是单数。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。三条写 With monochromatic light filter、Narrow spectral response half width (FWHM)、Small package: TO-18。产品页没有写应用栏。下载标 369 KB/PDF。aria-label 写 Si photodiode S16014-220，中间只有一个空格。主图 src 写成 k_s16014-220_pp_xx.jpg.thumb.252.252.jpg。alt 写 S16014-220 product photo。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents，没有 Notice。相关产品列出 Si photodiode S12742-220、Si photodiode S12742-254 和 Si photodiode S12742-275。相关产品图 src 写成 k_s2684-254_pp_xx.jpg，没有 .thumb.252.252。alt 写 Si photodiode  S12742 product photo，photodiode 和 S12742 之间有两个空格。S12742 已经单独成页，前缀不同，不放进这一页。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。" +
          "一级标题写 S16014-220。",
        "规格表感光面积 1.1 × 1.1 mm，× 是 U+00D7，两边有空格。封装 Metal。封装类别写成 TO-18，下一行写 with filter。冷却 Non-cooled。反向电压最大 5 V。光谱范围 216 to 224 nm。峰值 220 nm。光灵敏度典型 0.006 A/W。暗电流最大 10 pA。上升时间典型 0.1 μs，μ 是 U+03BC。终端电容典型 25 pF。噪声等效功率典型 2.3×10<sup>-13</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。没有截止频率。" +
          s16014Measure +
          "光谱图是 svg，data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_15_new_Product_graph_svg/KSPDB0390.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kspdb0390.svg，时间戳 1708065103300。光谱图没有 alt。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KSPDA0233.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0233.svg，时间戳 1739423691666。外形图没有 alt。" +
          s12742Docs,
        `${indexIntro}这一行是第 175 行，newState 是 false。productName 写 Si photodiode。productExp 写 Photodiode with band-pass filter for monochromatic light (220 nm) detection。产品页二级标题也是这一句。thumbAlt 写 S16014-220 product photo。缩略图文件名是 k_s16014-220_pp_xx.jpg。typeNameSort 写成 S16014-0220。类型的值写成 For monochromatic light，显示写成 For monochromatic light detection。method 里的类型值写成 For monochromatic light detection。感光面积 1.1 × 1.1，× 是 U+00D7。光谱范围的值写成 216 to 224，显示才补上 nm。光灵敏度 0.006 A/W。暗电流 10 pA。上升时间的值写成 0.1，显示写成 0.1 μs，μ 是 U+03BC。截止频率是 --。终端电容 25 pF。噪声等效功率的值写成 2.3×10<sup>-13</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Metal。封装类别的值写成 TO-18<br>with，显示写成 TO-18<br>with filter。冷却 Non-cooled。手册标 369 KB。索引地址 ${index}。联系地址末尾没有 .html。下一行是第 176 行，S16392-01CT。它用 s16392-01ct_kpin1096e.pdf，是别的前缀。`,
        s16014SheetLead +
          "产品页光灵敏度写成 0.006 A/W，对得上手册典型 6 mA/W，没有写最小 3.5 mA/W。产品页光谱范围写成 216 to 224 nm，对得上中心波长的最小和最大。产品页峰值 220 nm。产品页正文写半宽 11 nm，对得上典型值。产品页暗电流只写最大 10 pA。产品页上升时间 0.1 μs，对得上。产品页终端电容 25 pF，对得上。产品页噪声等效功率写成 2.3×10<sup>-13</sup>。手册写成 2.3 × 10-13。产品页测量条件写 λ=220 nm。手册光灵敏度条件写成 λ=CWL。产品页反向电压 5 V，对得上。产品页感光面积 1.1 × 1.1 mm，对得上。产品页封装写 Metal，封装类别写 TO-18 with filter。手册结构表封装写 TO-18。产品页没有写半宽的最小和最大、温度系数、分流电阻、工作温度和贮存温度。手册分流电阻最小 1 GΩ、典型 10 GΩ。光谱图产品页资源名是 KSPDB0390.svg，手册图号是 KSPDB0390EB，资源名没有印 EB。外形图产品页资源名是 KSPDA0233.svg，手册图号是 KSPDA0233EA，资源名没有印 EA。" +
          placeS16014,
      ]),
    ],
  },

  {
    id: "s16392-01ct",
    date: "2023-02",
    companyId: "hamamatsu",
    category: "product",
    title: "S16392-01CT：滨松 COB 型表面贴装 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s16392-01ct_kpin1096e.pdf。末页写 Information described in this material is current as of February 2023。最后一行写 Cat. No. KPIN1096E01 Feb. 2023 DN，记为约 2023 年 2 月。索引 newState 是 false，是第 176 行。",
    applications: [],
    technologies: [],
    models: [
      page("S16392-01CT", "2023-02", part("S16392-01CT"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 写成 Si PIN photodiode S16392-01CT，型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句。board. 和 Features 接上，中间没有空格。Features 和连字符之间没有空格，连字符后面也没有空格。各条特性之间也是连字符，连字符前后都没有空格。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：COB type, applicable to lead-free solder reﬂow，ﬂ 是 U+FB02。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S16392-01CT is a Si PIN photodiode for visible to near infrared range and is compatible with lead-free solder reflow processes. The small and thin leadless package allows reducing the mount area on a printed circuit board.。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。三条写 COB type, small and thin leadless package、Photosensitive area: 2.77 × 2.77 mm、High sensitivity: 0.7 A/W (λ=960 nm)。× 是 U+00D7。产品页没有写应用栏。下载标 321 KB/PDF。aria-label 写 Si PIN photodiode S16392-01CT。主图 src 写成 k_s16392-01ct_pp_xx.jpg.thumb.252.252.jpg。alt 写 S16392-01CT product photo。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents，没有 Notice。产品页没有相关产品。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。" +
          "一级标题写 S16392-01CT。",
        "规格表感光面积 2.77 × 2.77 mm，× 是 U+00D7，两边有空格。封装 Glass epoxy。封装类别 Surface mount type。冷却 Non-cooled。反向电压最大 20 V。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.7 A/W。暗电流最大 10000 pA。没有上升时间。截止频率典型 25 MHz。终端电容典型 15 pF。没有噪声等效功率。" +
          s16392Measure +
          "光谱图是 svg，data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_15_new_Product_graph_svg/KPINB0461EA.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kpinb0461ea.svg，时间戳 1739423712157。光谱图没有 alt。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KPINA0128EA.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kpina0128ea.svg，时间戳 1739423712208。外形图没有 alt。" +
          s16392Docs,
        `${indexIntro}这一行是第 176 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 COB type, applicable to lead-free solder reﬂow，ﬂ 是 U+FB02。产品页二级标题也是这一句。thumbAlt 写 S16392-01CT product photo。缩略图文件名是 k_s16392-01ct_pp_xx.jpg。typeNameSort 写成 S16392-0001CT。类型的值和显示都写成 --。感光面积 2.77 × 2.77，× 是 U+00D7。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.7 A/W。暗电流 10000 pA。上升时间是 --。截止频率 25 MHz。终端电容 15 pF。噪声等效功率是 --。封装的值写成 Glass，显示写成 Glass epoxy。封装类别的值写成 Surface mount，显示写成 Surface mount type。冷却 Non-cooled。手册标 321 KB。索引地址 ${index}。联系地址末尾没有 .html。下一行是第 177 行，S16586。它用 s16586_kspd1094e.pdf，是别的前缀。`,
        s16392SheetLead +
          "产品页光灵敏度只写典型 0.7 A/W，没有写最小 0.6 A/W。产品页测量条件把光灵敏度写成 λ=960 nm。手册写成 λ=λp，峰值也是 960 nm。产品页暗电流只写最大 10000 pA，对得上手册最大 10 nA，没有写典型 0.1 nA。产品页截止频率 25 MHz，对得上典型值，没有写最小 10 MHz。手册截止频率条件还写了 RL=50 Ω、λ=780 nm 和 -3 dB。产品页测量条件的截止频率只写 VR=12 V。产品页终端电容只写典型 15 pF，没有写最大 30 pF，条件 VR=12 V, f=1 MHz，对得上。产品页峰值 960 nm、反向电压 20 V、感光面积 2.77 × 2.77 mm，对得上。产品页光谱范围写成 320 to 1100 nm。手册光谱范围典型 320 to 1100 nm，最小和最大是横线。产品页封装写 Glass epoxy，封装类别写 Surface mount type。手册封装写 Surface mount type glass epoxy，密封材料写 Silicone。产品页没有写密封材料、工作温度、贮存温度、焊接温度和温度系数。手册温度系数 1.15 times/°C。光谱图产品页资源名是 KPINB0461EA.svg，对得上图号 KPINB0461EA。外形图产品页资源名是 KPINA0128EA.svg，对得上图号 KPINA0128EA。" +
          placeS16392,
      ]),
    ],
  },

  {
    id: "s16586",
    date: "2025-02",
    companyId: "hamamatsu",
    category: "product",
    title: "S16586：滨松高紫外耐受高速 TO-18 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s16586_kspd1094e.pdf。末页写 Information described in this material is current as of February 2025。最后一行写 Cat. No. KSPD1094E04 Feb. 2025 DN，记为约 2025 年 2 月。索引 newState 是 false，是第 177 行。",
    applications: [],
    technologies: [],
    models: [
      page("S16586", "2025-02", part("S16586"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 写成 Si PIN photodiode S16586，型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。这一页没有 name=\"description\"。og:description 是空标签，没有 content。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：High UV resistance, high-speed response, photodiodes for UV monitor。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S16586 is a high-speed response Si PIN photodiode that has achieved high reliability for monitoring ultraviolet light. They exhibit low sensitivity deterioration under UV light irradiation and are suitable for applications such as monitoring intense UV light sources.。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。五条写 With UV glass window (hermetically sealed)、High sensitivity in UV region、High-speed response、High reliability for monitoring UV light irradiation、Resin material not used。产品页没有写应用栏。下载标 290 KB/PDF。aria-label 写 Si PIN photodiode S16586。主图 src 写成 k_s16586_pp_xx.jpg.thumb.252.252.jpg。alt 写 S16586 product photo。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents，没有 Notice。相关产品列出 Si photodiode S12698-01、Si photodiode S12698-02、Si photodiode S12698-04、Si photodiode S12698-07 和 Photosensor amplifier C8366。相关产品图 src 写成 k_s1226-5bk_s1336-5bk_pp_xx.jpg、k_s1226-8bk_s1336-8bk_pp_xx.jpg、k_s1226-44bk_s1336-44bk_pp_xx.jpg、k_s12698-07_pp_xx.jpg 和 k_c8366_pp_xx.jpg，没有 .thumb.252.252。S12698-07 的图没有 alt。C8366 的 alt 写 C8366, -01 product photo。S12698 已经单独成页，前缀不同，不放进这一页。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。" +
          "一级标题写 S16586。",
        "规格表感光面积 φ0.8 mm，φ 是 U+03C6。封装 Metal。封装类别 TO-18。冷却 Non-cooled。反向电压最大 30 V。光谱范围 190 to 1000 nm。峰值 780 nm。光灵敏度典型 0.38 A/W。暗电流最大 15 pA。没有上升时间。截止频率写成 300 MHz*1，下一行写 500 MHz*2，表头没有写 typ.。终端电容典型 3.5 pF。噪声等效功率典型 5.8×10<sup>-15</sup> W/Hz<sup>1/2</sup>，× 两边没有空格。" +
          s16586Measure +
          "光谱图是 svg，data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_15_new_Product_graph_svg/KSPDB0442.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kspdb0442.svg，时间戳 1797993130139。光谱图没有 alt。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KSPDA0232.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0232.svg，时间戳 1797993130240。外形图没有 alt。" +
          s16586Docs,
        `${indexIntro}这一行是第 177 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 High UV resistance, high-speed response, photodiodes for UV monitor。产品页二级标题也是这一句。thumbAlt 写 S16586 product photo。缩略图文件名是 k_s16586_pp_xx.jpg。typeNameSort 写成 S16586。类型的值和显示都写成 --。感光面积的值写成 φ0.8，φ 是 U+03C6，显示写成 φ0.8 mm。光谱范围的值写成 190 to 1000，显示才补上 nm。光灵敏度 0.38 A/W。暗电流 15 pA。上升时间是 --。截止频率的值写成 300 MHz<sup>*1</sup><br>500 MHz<sup>*2</sup>，显示末尾还有一个空格。终端电容 3.5 pF。噪声等效功率的值写成 5.8×10<sup>-15</sup>，× 是 U+00D7，显示补上 W/Hz<sup>1/2</sup>。封装 Metal。封装类别 TO-18。冷却 Non-cooled。手册标 290 KB。索引地址 ${index}。联系地址末尾没有 .html。下一行是第 178 行，S16765-01MS。它用 s16765-01ms_etc_kspd1092e.pdf，是别的前缀。`,
        s16586SheetLead +
          "产品页光灵敏度只写典型 0.38 A/W。产品页测量条件把光灵敏度写成 λ=780 nm。手册写成 λ=λp，峰值也是 780 nm。产品页暗电流写最大 15 pA。手册典型 15 pA、最大 500 pA。产品页截止频率写成 300 MHz 和 500 MHz，对得上两组典型值，表头没有写 typ.。手册截止频率条件还写了 RL=50 Ω 和 -3 dB。产品页测量条件的截止频率只写 *1 VR=10 V 和 *2 VR=20 V。产品页终端电容 3.5 pF，对得上。产品页噪声等效功率写成 5.8×10<sup>-15</sup>。手册写成 5.8 × 10-15。产品页峰值 780 nm、反向电压 30 V，对得上。产品页光谱范围写成 190 to 1000 nm。手册光谱范围典型 190 to 1000 nm，最小和最大是横线。产品页感光面积写成 φ0.8 mm。手册写成 ϕ0.8 mm。产品页封装写 Metal，封装类别写 TO-18。手册结构表封装写 TO-18，窗材料写 UV glass。产品页没有写窗材料、工作温度、贮存温度和温度系数。手册温度系数 1.15 times/°C。光谱图产品页资源名是 KSPDB0442.svg，手册图号是 KSPDB0442EB，资源名没有印 EB。外形图产品页资源名是 KSPDA0232.svg，手册图号是 KSPDA0232EA，资源名没有印 EA。" +
          placeS16586,
      ]),
    ],
  },

  {
    id: "s16765-01ms",
    date: "2024-03",
    companyId: "hamamatsu",
    category: "product",
    title: "S16765-01MS：滨松低暗电流预成型封装硅光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s16765-01ms_etc_kspd1092e.pdf。末页写 Information described in this material is current as of March 2024。最后一行写 Cat. No. KSPD1092E02 Mar. 2024 DN，记为约 2024 年 3 月。索引 newState 是 false，是第 178 行。",
    applications: [],
    technologies: [],
    models: [
      page("S16765-01MS", "2024-03", part("S16765-01MS"), [
        "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 写成 Si photodiode S16765-01MS，型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句，写 These are premolded package photodiodes that offer low dark current. There is little stray light incident from the side and back of the package to the photosensitive area, and they can measure from low to high illumination with high accuracy.。可见正文不是这一句。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Low dark current, premolded packages。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 These are photodiodes that offer low dark current to measure low to high illumination with high accuracy. The premolded package is designed to block stray light from the side and back of the package to reaching the photosensitive area.。正文段末尾多一个 br。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符。第一条冒号后面是不换行空格 U+00A0，写成 S16838-01MS: 再写 For visible range。第二条连字符后面是不换行空格，写成 S16838/S16840-02MS: For visible to IR range。第三条连字符后面是不换行空格，冒号后面也是不换行空格，并把 visible 拆成 v isible，写成 S16765-01MS: For v isible to near IR range。产品页没有写应用栏。下载标 348 KB/PDF。aria-label 写 Si photodiode S16765-01MS。主图 src 写成 k_s16765-01ms_pp_xx.jpg/_jcr_content/renditions/thumb-k_s16765-01ms_pp_xx.jpg，没有 .thumb.252.252。主图没有 alt。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents，没有 Notice。相关产品列出 Si photodiode S16838-01MS、Si photodiode S16838-02MS、Si photodiode S16840-02MS 和 Si photodiode S16839-01MS。相关产品图 src 写成 k_s16838-01ms_pp_xx.jpg、k_s16765-01ms_pp_xx.jpg、k_s16840-02ms_pp_xx.jpg 和 k_s16839-01ms_pp_xx.jpg，没有 alt。S16838-02MS 的图用了 S16765-01MS 的文件名。S16838、S16839 和 S16840 是别的前缀，不放进这一页。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。" +
          "一级标题写 S16765-01MS。",
        "规格表感光面积 2.8 × 2.4 mm，× 是 U+00D7，两边有空格。封装 Plastic。封装类别写成 --。冷却 Non-cooled。没有反向电压。光谱范围 320 to 1000 nm。峰值 720 nm。光灵敏度典型 0.4 A/W。暗电流最大 20 pA。上升时间典型 0.5 μs，μ 是 U+03BC。没有截止频率。终端电容典型 200 pF。没有噪声等效功率。" +
          s16765Measure +
          "光谱图是 svg，data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_15_new_Product_graph_svg/KSPDB0427.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kspdb0427.svg，时间戳 1739423774734。光谱图没有 alt。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KSPDA0226.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0226.svg，时间戳 1739423774785。外形图没有 alt。" +
          s16765Docs,
        `${indexIntro}这一行是第 178 行，newState 是 false。productName 写 Si photodiode。productExp 写 Low dark current, premolded packages。产品页二级标题也是这一句。thumbAlt 是空的。缩略图文件名是 k_s16765-01ms_pp_xx.jpg。typeNameSort 写成 S16765-0001MS。类型的值和显示都写成 --。感光面积 2.8 × 2.4，× 是 U+00D7。光谱范围的值写成 320 to 1000，显示才补上 nm。光灵敏度 0.4 A/W。暗电流 20 pA。上升时间的值写成 0.5，显示写成 0.5 μs，μ 是 U+03BC。截止频率是 --。终端电容 200 pF。噪声等效功率是 --。封装 Plastic。封装类别的值和显示都写成 --。冷却 Non-cooled。手册标 348 KB。索引地址 ${index}。联系地址末尾没有 .html。下一行是第 179 行，S16838-01MS。它仍用 s16765-01ms_etc_kspd1092e.pdf，是别的前缀。`,
        s16765SheetLead +
          "产品页光灵敏度只写典型 0.4 A/W，对得上手册 λp 典型值，没有写 560 nm 的 0.33 A/W 和 633 nm 的 0.37 A/W。产品页暗电流只写最大 20 pA。产品页上升时间 0.5 μs，对得上。手册上升时间条件还写了 VR=0 V 和 RL=1 kΩ。产品页测量条件没有写上升时间。产品页终端电容 200 pF，对得上。产品页峰值 720 nm、感光面积 2.8 × 2.4 mm，对得上。产品页光谱范围写成 320 to 1000 nm。产品页封装写 Plastic，封装类别写成 --。手册封装写 Plastic，窗材料写 Silicone resin。产品页没有写反向电压、窗材料、工作温度、贮存温度、短路电流和分流电阻。手册反向电压 10 V。手册短路电流典型 3.1 µA。手册分流电阻典型 50 GΩ。光谱图产品页资源名是 KSPDB0427.svg，手册图号是 KSPDB0427EA，资源名没有印 EA。外形图产品页资源名是 KSPDA0226.svg，手册图号是 KSPDA0226EA，资源名没有印 EA。" +
          placeS16765,
      ]),
    ],
  },

  {
    id: "s16838",
    date: "2024-03",
    companyId: "hamamatsu",
    category: "product",
    title: "S16838：滨松低暗电流预成型封装硅光电二极管",
    summary:
      "产品页没有写发布日期。两只共用这一页。手册文件名是 s16765-01ms_etc_kspd1092e.pdf。末页写 Information described in this material is current as of March 2024。最后一行写 Cat. No. KSPD1092E02 Mar. 2024 DN，记为约 2024 年 3 月。索引 newState 都是 false，是第 179 行和第 180 行。",
    applications: [],
    technologies: [],
    models: [
      page("S16838-01MS", "2024-03", part("S16838-01MS"), [
        s16838Page +
          "页面标题和 og:title 写成 Si photodiode S16838-01MS，型号和竖线之间有一个空格。aria-label 写 Si photodiode S16838-01MS。主图 src 写成 k_s16838-01ms_pp_xx.jpg/_jcr_content/renditions/thumb-k_s16838-01ms_pp_xx.jpg，没有 .thumb.252.252。相关产品列出 Si photodiode S16765-01MS、Si photodiode S16838-02MS、Si photodiode S16840-02MS 和 Si photodiode S16839-01MS。相关产品图 src 写成 k_s16765-01ms_pp_xx.jpg、k_s16765-01ms_pp_xx.jpg、k_s16840-02ms_pp_xx.jpg 和 k_s16839-01ms_pp_xx.jpg，没有 alt。S16838-02MS 的图用了 S16765-01MS 的文件名。S16765、S16839 和 S16840 是别的前缀，不放进这一页。S16838-02MS 放在同一页。一级标题写 S16838-01MS。",
        "规格表感光面积 2.8 × 2.4 mm，× 是 U+00D7，两边有空格。封装 Plastic。封装类别 With filter。冷却 Non-cooled。没有反向电压。光谱范围 320 to 730 nm。峰值 560 nm。光灵敏度典型 0.3 A/W。暗电流最大 10 pA。上升时间典型 2.5 μs，μ 是 U+03BC。没有截止频率。终端电容典型 700 pF。没有噪声等效功率。" +
          s16838Measure +
          s16838Graph +
          "coreimg 文件名写成小写 kspdb0427.svg，时间戳 1739423789896。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KSPDA0225.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0225.svg，时间戳 1739423789947。外形图没有 alt。" +
          s16765Docs,
        `${indexIntro}这一行是第 179 行，newState 是 false。productName 写 Si photodiode。productExp 写 Low dark current, premolded packages。产品页二级标题也是这一句。thumbAlt 是空的。缩略图文件名是 k_s16838-01ms_pp_xx.jpg。typeNameSort 写成 S16838-0001MS。类型的值和显示都写成 --。感光面积 2.8 × 2.4，× 是 U+00D7。光谱范围的值写成 320 to 730，显示才补上 nm。光灵敏度 0.3 A/W。暗电流 10 pA。上升时间的值写成 2.5，显示写成 2.5 μs，μ 是 U+03BC。截止频率是 --。终端电容 700 pF。噪声等效功率是 --。封装 Plastic。封装类别的值写成 With，显示写成 With filter。冷却 Non-cooled。手册标 348 KB。索引地址 ${index}。联系地址末尾没有 .html。另外一只 S16838-02MS 放在同一页。`,
        s16838SheetLead +
          "结构表这一只光谱范围 320 to 730 nm，峰值 560 nm。光灵敏度条件 λp，典型 0.3 A/W。GaP LED 560 nm 典型 0.3 A/W。He-Ne laser 633 nm 典型 0.19 A/W。红外灵敏度比典型 10%。短路电流条件 100 lx，典型 0.6 µA。短路电流温度系数典型 -0.01 %/°C。产品页光灵敏度只写典型 0.3 A/W，对得上手册 λp 典型值。产品页暗电流只写最大 10 pA。产品页上升时间 2.5 μs，对得上。产品页终端电容 700 pF，对得上。产品页峰值 560 nm、感光面积 2.8 × 2.4 mm，对得上。产品页光谱范围写成 320 to 730 nm。产品页封装写 Plastic，封装类别写 With filter。手册封装写 Plastic，窗材料写 Visual-compensation filter。产品页没有写反向电压、窗材料、工作温度、贮存温度、短路电流和分流电阻。手册反向电压 10 V。手册分流电阻最小 10 GΩ、典型 100 GΩ。光谱图产品页资源名是 KSPDB0427.svg，手册图号是 KSPDB0427EA，资源名没有印 EA。外形图产品页资源名是 KSPDA0225.svg，手册图号是 KSPDA0225EA，资源名没有印 EA。" +
          placeS16838,
      ]),
      page("S16838-02MS", "2024-03", part("S16838-02MS"), [
        s16838Page +
          "页面标题和 og:title 写成 Si photodiode S16838-02MS，型号和竖线之间有一个空格。aria-label 写 Si photodiode S16838-02MS。主图 src 写成 k_s16765-01ms_pp_xx.jpg/_jcr_content/renditions/thumb-k_s16765-01ms_pp_xx.jpg，没有 .thumb.252.252，用的是 S16765-01MS 的图。相关产品列出 Si photodiode S16765-01MS、Si photodiode S16838-01MS、Si photodiode S16840-02MS 和 Si photodiode S16839-01MS。相关产品图 src 写成 k_s16765-01ms_pp_xx.jpg、k_s16838-01ms_pp_xx.jpg、k_s16840-02ms_pp_xx.jpg 和 k_s16839-01ms_pp_xx.jpg，没有 alt。S16765、S16839 和 S16840 是别的前缀，不放进这一页。S16838-01MS 放在同一页。一级标题写 S16838-02MS。",
        "规格表感光面积 2.8 × 2.4 mm，× 是 U+00D7，两边有空格。封装 Plastic。封装类别写成 --。冷却 Non-cooled。没有反向电压。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.58 A/W。暗电流最大 10 pA。上升时间典型 2.5 μs，μ 是 U+03BC。没有截止频率。终端电容典型 700 pF。没有噪声等效功率。" +
          s16838Measure +
          s16838Graph +
          "coreimg 文件名写成小写 kspdb0427.svg，时间戳 1739423813159。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KSPDA0226.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0226.svg，时间戳 1739423813210。外形图没有 alt。" +
          s16765Docs,
        `${indexIntro}这一行是第 180 行，newState 是 false。productName 写 Si photodiode。productExp 写 Low dark current, premolded packages。产品页二级标题也是这一句。thumbAlt 是空的。缩略图文件名是 k_s16765-01ms_pp_xx.jpg，用的是 S16765-01MS 的图。typeNameSort 写成 S16838-0002MS。类型的值和显示都写成 --。感光面积 2.8 × 2.4，× 是 U+00D7。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.58 A/W。暗电流 10 pA。上升时间的值写成 2.5，显示写成 2.5 μs，μ 是 U+03BC。截止频率是 --。终端电容 700 pF。噪声等效功率是 --。封装 Plastic。封装类别的值和显示都写成 --。冷却 Non-cooled。手册标 348 KB。索引地址 ${index}。联系地址末尾没有 .html。下一行是第 181 行，S16839-01MS。它用 s16839-01ms_kspd1093e.pdf，是别的前缀。`,
        s16838SheetLead +
          "结构表这一只光谱范围 320 to 1100 nm，峰值 960 nm。光灵敏度条件 λp，典型 0.58 A/W。GaP LED 560 nm 典型 0.33 A/W。He-Ne laser 633 nm 典型 0.38 A/W。红外灵敏度比写成横线。短路电流条件 100 lx，典型 5.6 µA。短路电流温度系数典型 0.1 %/°C。产品页光灵敏度只写典型 0.58 A/W，对得上手册 λp 典型值。产品页暗电流只写最大 10 pA。产品页上升时间 2.5 μs，对得上。产品页终端电容 700 pF，对得上。产品页峰值 960 nm、感光面积 2.8 × 2.4 mm，对得上。产品页光谱范围写成 320 to 1100 nm。产品页封装写 Plastic，封装类别写成 --。手册封装写 Plastic，窗材料写 Silicone resin。产品页没有写反向电压、窗材料、工作温度、贮存温度、短路电流和分流电阻。手册反向电压 10 V。手册分流电阻最小 10 GΩ、典型 100 GΩ。光谱图产品页资源名是 KSPDB0427.svg，手册图号是 KSPDB0427EA，资源名没有印 EA。外形图产品页资源名是 KSPDA0226.svg，手册图号是 KSPDA0226EA，资源名没有印 EA。" +
          placeS16838,
      ]),
    ],
  },

  {
    id: "s16839-01ms",
    date: "2024-03",
    companyId: "hamamatsu",
    category: "product",
    title: "S16839-01MS：滨松接近光谱光视效率的硅光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s16839-01ms_kspd1093e.pdf。末页写 Information described in this material is current as of March 2024。最后一行写 Cat. No. KSPD1093E01 Mar. 2024 DN，记为约 2024 年 3 月。索引 newState 是 false，是第 181 行。",
    applications: [],
    technologies: [],
    models: [
      page("S16839-01MS", "2024-03", part("S16839-01MS"), [
        "产品页没有写发布日期。导语写 Si photodiode。页面标题和 og:title 写成 Si photodiode S16839-01MS，型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。name=\"description\" 和 og:description 是同一句，写 The S16839-01MS is a Si photodiode having a spectral response characteristic that is more similar to the human eye sensitivity (spectral luminous efficiency) than our visible-compensated sensors (S16838-01MS, etc.).。可见正文也是这一句。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Photodiode with sensitivity close to spectral luminous efficiency。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S16839-01MS is a Si photodiode having a spectral response characteristic that is more similar to the human eye sensitivity (spectral luminous efficiency) than our visible-compensated sensors (S16838-01MS, etc.).。正文段末尾没有 br。特性段前面是 br。Features 是粗体，后面是 br。可见特性第一条行首是连字符。第二条和第三条行首是全角空格 U+3000，没有连字符，写成 Spectral response range: 480 to 660 nm 和 Peak sensitivity wavelength: 550 nm。后面三条再写连字符：Premolded package for reliability、Photosensitive area: 2.4 × 2.8 mm、High-speed response: 0.5 µs (VR=0 V, RL=1 kΩ)。× 是 U+00D7。µ 是 U+00B5。Ω 是 U+2126。产品页没有写应用栏。下载标 296 KB/PDF。aria-label 写 Si photodiode S16839-01MS。主图 src 写成 k_s16839-01ms_pp_xx.jpg/_jcr_content/renditions/thumb-k_s16839-01ms_pp_xx.jpg，没有 .thumb.252.252。主图没有 alt。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents，没有 Notice。相关产品列出 Si photodiode S16765-01MS、Si photodiode S16838-01MS、Si photodiode S16838-02MS 和 Si photodiode S16840-02MS。相关产品图 src 写成 k_s16765-01ms_pp_xx.jpg、k_s16838-01ms_pp_xx.jpg、k_s16765-01ms_pp_xx.jpg 和 k_s16840-02ms_pp_xx.jpg，没有 alt。S16838-02MS 的图用了 S16765-01MS 的文件名。S16765、S16838 和 S16840 是别的前缀，不放进这一页。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。" +
          "一级标题写 S16839-01MS。",
        "规格表感光面积 2.8 × 2.4 mm，× 是 U+00D7，两边有空格。封装 Plastic。封装类别 With filter。冷却 Non-cooled。没有反向电压。光谱范围 480 to 660 nm。峰值 550 nm。光灵敏度典型 0.38 A/W。暗电流最大 20 pA。上升时间典型 0.5 μs，μ 是 U+03BC。没有截止频率。终端电容典型 200 pF。没有噪声等效功率。" +
          s16839Measure +
          "光谱图是 svg，data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_15_new_Product_graph_svg/KSPDB0133.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kspdb0133.svg，时间戳 1739423862509。光谱图没有 alt。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KSPDA0229.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0229.svg，时间戳 1739423862560。外形图没有 alt。" +
          s16765Docs,
        `${indexIntro}这一行是第 181 行，newState 是 false。productName 写 Si photodiode。productExp 写 Photodiode with sensitivity close to spectral luminous efficiency。产品页二级标题也是这一句。thumbAlt 是空的。缩略图文件名是 k_s16839-01ms_pp_xx.jpg。typeNameSort 写成 S16839-0001MS。类型的值和显示都写成 --。感光面积 2.8 × 2.4，× 是 U+00D7。光谱范围的值写成 480 to 660，显示才补上 nm。光灵敏度 0.38 A/W。暗电流 20 pA。上升时间的值写成 0.5，显示写成 0.5 μs，μ 是 U+03BC。截止频率是 --。终端电容 200 pF。噪声等效功率是 --。封装 Plastic。封装类别的值写成 With，显示写成 With filter。冷却 Non-cooled。手册标 296 KB。索引地址 ${index}。联系地址末尾没有 .html。下一行是第 182 行，S16840-02MS。它用 s16765-01ms_etc_kspd1092e.pdf，是别的前缀。`,
        s16839SheetLead +
          "产品页光灵敏度只写典型 0.38 A/W，对得上手册 λ=λp 典型值。产品页暗电流只写最大 20 pA，没有写典型 2 pA。产品页上升时间 0.5 μs，对得上。手册上升时间条件还写了 VR=0 V 和 RL=1 kΩ。产品页测量条件没有写上升时间。产品页终端电容 200 pF，对得上。产品页峰值 550 nm，对得上。产品页光谱范围写成 480 to 660 nm。手册光谱范围典型 480 to 660 nm，最小和最大是横线。产品页规格表感光面积写成 2.8 × 2.4 mm。产品页特性写成 2.4 × 2.8 mm。手册特性也写成 2.4 × 2.8 mm。手册外形图写成 2.8 × 2.4。产品页封装写 Plastic，封装类别写 With filter。手册绝对最大额定表没有封装列，也没有窗材料列。外形图上写 Filter。产品页没有写反向电压、工作温度、贮存温度和短路电流。手册反向电压 10 V。手册短路电流最小 0.37 µA、典型 0.43 µA。光谱图产品页资源名是 KSPDB0133.svg，手册图号是 KSPDB0133EC，资源名没有印 EC。外形图产品页资源名是 KSPDA0229.svg，手册图号是 KSPDA0229EA，资源名没有印 EA。" +
          placeS16839,
      ]),
    ],
  },

  {
    id: "s16840-02ms",
    date: "2024-03",
    companyId: "hamamatsu",
    category: "product",
    title: "S16840-02MS：滨松低暗电流预成型封装硅光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s16765-01ms_etc_kspd1092e.pdf。末页写 Information described in this material is current as of March 2024。最后一行写 Cat. No. KSPD1092E02 Mar. 2024 DN，记为约 2024 年 3 月。索引 newState 是 false，是第 182 行。",
    applications: [],
    technologies: [],
    models: [
      page("S16840-02MS", "2024-03", part("S16840-02MS"), [
        s16838Page +
          "页面标题和 og:title 写成 Si photodiode S16840-02MS，型号和竖线之间有一个空格。aria-label 写 Si photodiode S16840-02MS。主图 src 写成 k_s16840-02ms_pp_xx.jpg/_jcr_content/renditions/thumb-k_s16840-02ms_pp_xx.jpg，没有 .thumb.252.252。相关产品列出 Si photodiode S16765-01MS、Si photodiode S16838-01MS、Si photodiode S16838-02MS 和 Si photodiode S16839-01MS。相关产品图 src 写成 k_s16765-01ms_pp_xx.jpg、k_s16838-01ms_pp_xx.jpg、k_s16765-01ms_pp_xx.jpg 和 k_s16839-01ms_pp_xx.jpg，没有 alt。S16838-02MS 的图用了 S16765-01MS 的文件名。S16765、S16838 和 S16839 是别的前缀，不放进这一页。一级标题写 S16840-02MS。",
        "规格表感光面积 1.3 × 1.3 mm，× 是 U+00D7，两边有空格。封装 Plastic。封装类别写成 --。冷却 Non-cooled。没有反向电压。光谱范围 320 to 1100 nm。峰值 960 nm。光灵敏度典型 0.58 A/W。暗电流最大 10 pA。上升时间典型 0.5 μs，μ 是 U+03BC。没有截止频率。终端电容典型 200 pF。没有噪声等效功率。" +
          s16838Measure +
          s16838Graph +
          "coreimg 文件名写成小写 kspdb0427.svg，时间戳 1739490506479。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KSPDA0228.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kspda0228.svg，时间戳 1739490506530。外形图没有 alt。" +
          s16765Docs,
        `${indexIntro}这一行是第 182 行，newState 是 false。productName 写 Si photodiode。productExp 写 Low dark current, premolded packages。产品页二级标题也是这一句。thumbAlt 是空的。缩略图文件名是 k_s16840-02ms_pp_xx.jpg。typeNameSort 写成 S16840-0002MS。类型的值和显示都写成 --。感光面积 1.3 × 1.3，× 是 U+00D7。光谱范围的值写成 320 to 1100，显示才补上 nm。光灵敏度 0.58 A/W。暗电流 10 pA。上升时间的值写成 0.5，显示写成 0.5 μs，μ 是 U+03BC。截止频率是 --。终端电容 200 pF。噪声等效功率是 --。封装 Plastic。封装类别的值和显示都写成 --。冷却 Non-cooled。手册标 348 KB。索引地址 ${index}。联系地址末尾没有 .html。下一行是第 183 行，S17348。它用 s17348_kpin1098e.pdf，是别的前缀。`,
        s16840SheetLead +
          "产品页光灵敏度只写典型 0.58 A/W，对得上手册 λp 典型值，没有写 560 nm 的 0.33 A/W 和 633 nm 的 0.38 A/W。产品页暗电流只写最大 10 pA。产品页上升时间 0.5 μs，对得上。手册上升时间条件还写了 VR=0 V 和 RL=1 kΩ。产品页测量条件没有写上升时间。产品页终端电容 200 pF，对得上。产品页峰值 960 nm、感光面积 1.3 × 1.3 mm，对得上。产品页光谱范围写成 320 to 1100 nm。产品页封装写 Plastic，封装类别写成 --。手册封装写 Plastic，窗材料写 Silicone resin。产品页没有写反向电压、窗材料、工作温度、贮存温度、短路电流和分流电阻。手册反向电压 10 V。手册短路电流典型 1.3 µA。手册分流电阻典型 250 GΩ。光谱图产品页资源名是 KSPDB0427.svg，手册图号是 KSPDB0427EA，资源名没有印 EA。外形图产品页资源名是 KSPDA0228.svg，手册图号是 KSPDA0228EA，资源名没有印 EA。" +
          placeS16838,
      ]),
    ],
  },

  {
    id: "s17348",
    date: "2026-06",
    companyId: "hamamatsu",
    category: "product",
    title: "S17348：滨松可见到红外光度测量 TO-5 Si PIN 光电二极管",
    summary:
      "产品页没有写发布日期。手册文件名是 s17348_kpin1098e.pdf。末页写 Information described in this material is current as of June 2026。目录号和日期分成两行，写 Cat. No. KPIN1098E01 和 Jun. 2026 DN，记为约 2026 年 6 月。索引 newState 是 false，是第 183 行。",
    applications: [],
    technologies: [],
    models: [
      page("S17348", "2026-06", part("S17348"), [
        "产品页没有写发布日期。导语写 Si PIN photodiode。页面标题和 og:title 写成 Si PIN photodiode S17348，型号和竖线之间有一个空格。keywords 写 Si photodiodes，末尾没有空格。这一页没有 name=\"description\"。og:description 是空标签，没有 content。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：Si PIN photodiode for visible to infrared photometry。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文段。正文写 The S17348 is a Si PIN photodiode developed for YAG lasers (1060 nm). High photosensitivity of 0.37 A/W at 1060 nm and high-speed response of 120 MHz are realized.。正文段末尾没有 br。特性段前面是 br。Features 是粗体，后面是 br。可见特性行首是连字符，后面是一个普通空格。五条写 High sensitivity in infrared region: 0.37 A/W (λ=1060 nm)、High-speed response: fc=120 MHz (VR=100 V)、Low capacitance: Ct=6.5 pF (VR=100 V)、Large photosensitive area: φ3 mm、High reliability: TO-5 metal package。第二条冒号后面是不换行空格 U+00A0。λ 是 U+03BB。φ 是 U+03C6。截止频率和电容这两条的 R 写成下标。产品页没有写应用栏。下载标 312 KB/PDF。aria-label 写 Si PIN photodiode S17348。主图 src 写成 k_s17348_pp_xx.jpg/_jcr_content/renditions/thumb-k_s17348_pp_xx.jpg，没有 .thumb.252.252。主图没有 alt。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents，没有 Notice。产品页没有相关产品。型号区下面的 JS__Load--ContentsRelated1 仍是 State--Hide。" +
          "一级标题写 S17348。",
        "规格表感光面积 φ3.0 mm，φ 是 U+03C6。封装 Metal。封装类别 TO-5。冷却 Non-cooled。反向电压最大 150 V。光谱范围 360 to 1120 nm。峰值 940 nm。光灵敏度典型 0.37 A/W。暗电流最大 10000 pA。没有上升时间。截止频率典型 120 MHz。终端电容典型 6.5 pF。没有噪声等效功率。" +
          s17348Measure +
          "光谱图是 svg，data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_15_new_Product_graph_svg/KPINB0471.svg。目录名是 03_15_new_Product_graph_svg。coreimg 文件名写成小写 kpinb0471.svg，时间戳 1747276220350。光谱图没有 alt。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KPINA0131.svg。目录名是 03_14_new_Product_Dimensional outline_svg。coreimg 文件名写成小写 kpina0131.svg，时间戳 1747276220391。外形图没有 alt。" +
          s15137Docs,
        `${indexIntro}这一行是第 183 行，newState 是 false。productName 写 Si PIN photodiode。productExp 写 Si PIN photodiode for visible to infrared photometry。产品页二级标题也是这一句。thumbAlt 是空的。缩略图文件名是 k_s17348_pp_xx.jpg。typeNameSort 写成 S17348。类型的值写成 For YAG laser，显示写成 For YAG laser detection。method 里的类型值写成 For YAG laser detection。感光面积的值写成 φ3.0，φ 是 U+03C6，显示写成 φ3.0 mm。光谱范围的值写成 360 to 1120，显示才补上 nm。光灵敏度 0.37 A/W。暗电流 10000 pA。上升时间是 --。截止频率 120 MHz。终端电容 6.5 pF。噪声等效功率是 --。封装 Metal。封装类别 TO-5。冷却 Non-cooled。手册标 312 KB。索引地址 ${index}。联系地址末尾没有 .html。这一行是索引最后一行。`,
        s17348SheetLead +
          "产品页光灵敏度只写典型 0.37 A/W，没有写最小 0.32 A/W。产品页测量条件把光灵敏度写成 λ=1060 nm，对得上手册。产品页暗电流只写最大 10000 pA，对得上手册最大 10 nA，没有写典型 0.3 nA。产品页截止频率 120 MHz，对得上。手册截止频率条件还写了 RL=50 Ω 和 λ=1060 nm。产品页测量条件的截止频率写成 VR=100 V, RL=50 Ω, λ=1060 nm。产品页终端电容 6.5 pF，对得上。产品页峰值 940 nm、反向电压 150 V，对得上。产品页光谱范围写成 360 to 1120 nm。手册光谱范围典型 360 to 1120 nm，最小和最大是横线。产品页感光面积写成 φ3.0 mm。手册结构表写成 ϕ3 mm。手册外形图写成 ɸ3.0。产品页封装写 Metal，封装类别写 TO-5。手册结构表封装写 TO-5，窗材料写 Borosilicate glass。产品页没有写窗材料、工作温度、贮存温度和短路电流。手册短路电流最小 6.9 µA、典型 7.6 µA。光谱图产品页资源名是 KPINB0471.svg，手册图号是 KPINB0471EA，资源名没有印 EA。外形图产品页资源名是 KPINA0131.svg，手册图号是 KPINA0131EA，资源名没有印 EA。" +
          placeS17348,
      ]),
    ],
  },

];
