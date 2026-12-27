const page = (name, date, url, points, linkLabel = "打开产品页") => ({
  name,
  date,
  url,
  linkLabel,
  points,
});

const part = (name) =>
  `https://www.hamamatsu.com/us/en/product/optical-sensors/infrared-detector/inassb-photovoltaic-detector/${name}.html`;

const sheetBpf =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/p16612-033cf_etc_kird1150e.pdf";

const sheetMa =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/p16112-011ma_etc_kird1145e.pdf";

const index =
  "https://www.hamamatsu.com/us/en/product/optical-sensors/infrared-detector/inassb-photovoltaic-detector.html";

const docsCommon =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。安全注意事项 Safety consideration / Opto-semiconductors 标 34 KB/PDF，文件名是 notice_safe_e.pdf。化合物注意事项 Precautions / Compound opto-semiconductors (photosensors, light emitters) 标 390 KB/PDF，文件名是 kxx-a12047-eng.pdf。";

const docsTail =
  "选型指南 Selection guide / Infrared detectors 标 2.2 MB/PDF，文件名是 infrared_kird0001e.pdf。技术笔记 Technical note / Compound opto-semiconductor photosensors 标 3.1 MB/PDF，文件名是 compound_kird9004e.pdf。应用笔记 Application note / CO₂ Measurement by InAsSb photovoltaic detectors and Mid infrared LEDs 标 702 KB/PDF，文件名是 an_co2_koth0026e.pdf，₂ 是下标。";

const docsSmt =
  "表面贴装注意事项 Precautions / Surface mount type products 标 407 KB/PDF，文件名是 kxx-a12029-eng.pdf。";

const cfBody = (name, wave, use) =>
  `产品页没有写发布日期。导语写 InAsSb photovoltaic detector。页面标题和 og:title 写成 InAsSb photovoltaic detector ${name}，型号和竖线之间有一个空格。keywords 写 InAsSb photovoltaic detectors。这一页没有 name="description"。og:description 是空标签，没有 content。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class="Txt__Limit" 里，是一行：Band-pass filter-integrated IR detector (${wave})。μ 是 U+03BC。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文。第一句写 The ${name} is InAsSb photovoltaic detectors that use a band-pass ﬁlter for the window.，The 后面是不换行空格，ﬁ 是连字 U+FB01，detectors 是复数。下一句写 By using a back-illuminated structure, we greatly improved the sensitivity temperature coefficient compared to the front-illuminated type.。再写 It is a band-pass ﬁlters with center wavelength of ${wave}.，ﬁlters 是复数。再写 Product using this ﬁlter is suitable for ${use}.。末句写 It is environmentally friendly infrared detectors and do not use lead, mercury, or cadmium, which are substances restricted by the RoHS directive.。特性前面是 br，Features 是粗体，后面是 br。五条都紧挨连字符：High sensitivity、High-speed response、High shunt resistance、Compact, surface mount ceramic package、Compatible with lead-free solder reﬂow。最后一条的 ﬂ 是连字 U+FB02。下载标 Datasheet 538 KB/PDF。面包屑 aria-label 写 InAsSb photovoltaic detector ${name}。主图 src 写成 k_p16612-033cf_pp_xx.jpg.thumb.252.252.jpg。主图没有 alt。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents。unit 的 u 是小写。相关产品只列出 Amplifier for infrared detector C4159-01。C4159-01 是放大器，不是传感器，不放进这一页。一级标题写 ${name}。`;

const bpfBody = (name, wave, use) =>
  `产品页没有写发布日期。导语写 InAsSb photovoltaic detector。页面标题和 og:title 写成 InAsSb photovoltaic detector ${name}，型号和竖线之间有一个空格。keywords 写 InAsSb photovoltaic detectors。这一页没有 name="description"。og:description 是空标签，没有 content。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class="Txt__Limit" 里，是一行：Band-pass filter-integrated IR detector (${wave})。μ 是 U+03BC。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文。第一句写 The ${name} is InAsSb photovoltaic detectors that use a band-pass ﬁlter for the window.，The 后面是不换行空格，ﬁ 是连字 U+FB01，detectors 是复数。下一句写 By using a back-illuminated structure, we greatly improved the sensitivity temperature coefficient compared to the front-illuminated type.。再写 It is a band-pass ﬁlters with center wavelength of ${wave}.，ﬁlters 是复数。再写 Product using this ﬁlter is suitable for ${use}.。末句写 It is environmentally friendly infrared detectors and do not use lead, mercury, or cadmium, which are substances restricted by the RoHS directive.。特性前面是 br，Features 是粗体，后面是 br。四条都紧挨连字符：High sensitivity、High-speed response、High shunt resistance、RoHS compliant (lead, mercury, cadmium free)。下载标 Datasheet 538 KB/PDF。面包屑 aria-label 写 InAsSb photovoltaic detector ${name}。主图 src 写成 k_p16112-033mf_pp_xx.jpg/_jcr_content/renditions/thumb-k_p16112-033mf_pp_xx.jpg，没有 .thumb.252.252。主图没有 alt。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents。unit 的 u 是小写。相关产品只列出 Amplifier for infrared detector C4159-01。C4159-01 是放大器，不是传感器，不放进这一页。一级标题写 ${name}。`;

export const inassbProducts = [
  {
    id: "p16112",
    date: "2026-07",
    companyId: "hamamatsu",
    category: "product",
    title: "P16112：滨松 InAsSb 光伏红外探测器",
    summary:
      "七只产品页都没有写发布日期。带通滤光片六只的手册是 p16612-033cf_etc_kird1150e.pdf，末页写 Cat. No. KIRD1150E09 和 Jul. 2026 DN，并写 Information described in this material is current as of July 2026。P16112-011MA 的手册是 p16112-011ma_etc_kird1145e.pdf，末页写 Cat. No. KIRD1145E07 和 Jul. 2026 DN，也写 current as of July 2026。两份都记为约 2026 年 7 月。索引把 P16112-044MF 和 P16112-047MF 标成新，分别是第 1 行和第 2 行。七只感光面都是 0.7 × 0.7 mm，封装都是 TO-46，都不制冷。六只带通型截止波长写成 --。P16112-011MA 峰值 4.1 μm，截止 5.3 μm。",
    applications: [],
    technologies: [],
    models: [
      page("P16112-044MF", "2026-07", part("P16112-044MF"), [
        bpfBody("P16112-044MF", "4.47 μm", "gas measurement") +
          "一级标题所在区块 class 含 State--New。",
        "规格表元件数 1。感光面 0.7 × 0.7 mm，乘号是 U+00D7。封装 Metal。封装类别 TO-46，下一行写 (with BPF)。冷却 Non-cooled。峰值波长典型 4.47 μm (BPF)。截止波长典型 --。光灵敏度典型 3.1 mA/W。探测率典型 6.8 × 10<sup>8</sup> cm・Hz<sup>1/2</sup>/W，× 是 U+00D7，中间的点是 U+30FB。噪声等效功率典型 1.0 × 10<sup>-10</sup> W/Hz<sup>1/2</sup>。上升时间典型 15 ns。端子电容典型 0.5 pF。测量条件写 Ta=25 ℃，℃ 是 U+2103，Detectivity D*: λ=λp, fc=1200 Hz, Δf=1 Hz。光谱图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_15_new_Product_graph_svg/KIRDB0732.svg。coreimg 文件名写成小写 kirdb0732.svg，时间戳 1785462853056。光谱图没有 alt。外形图题写 Dimensional outline (unit: mm)。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KIRDA0284.svg。coreimg 文件名写成小写 kirda0284.svg，时间戳 1785462853115。外形图没有 alt。" +
          docsCommon +
          "这一页没有表面贴装注意事项。" +
          docsTail,
        "索引一级标题写 InAsSb photovoltaic detectors。页面标题写 InAsSb photovoltaic detectors | Hamamatsu Photonics。说明写 InAsSb photovoltaic detectors deliver high sensitivity within 5 μm, 8 μm, and 11 μm.。这一行是第 1 行，newState 是 true。productName 写 InAsSb photovoltaic detector。productExp 写 Band-pass filter-integrated IR detector (4.47 μm)。thumbAlt 是 null。缩略图文件名是 k_p16112-033mf_pp_xx.jpg。typeNameSort 写成 P16112-0044MF。封装类别的值写成 TO-46<br>(with，显示写成 TO-46<br>(with BPF)。冷却 Non-cooled。截止波长 --。峰值的值写成 4.47 μm，显示写成 4.47 μm (BPF)。光灵敏度 3.1 mA/W。探测率 6.8 × 10<sup>8</sup>。噪声等效功率 1.0 × 10<sup>-10</sup>。上升时间 15 ns。端子电容 0.5 pF。手册标 538 KB。索引地址 " +
          index +
          "。联系地址末尾没有 .html。同一索引还有 P16612、P16849、P17442、P18062、P11120、P13243、P16113、P16114 和 P16702，前缀不同，不放进这一页。其余六只 P16112 是同一前缀，放在这一页。",
        "手册 " +
          sheetBpf +
          "。文件名是 p16612-033cf_etc_kird1150e.pdf。pdf 信息里的 Title 写 InAsSb photovoltaic detectors P16112/P16612/P16849 series (with band-pass filter)。封面写 InAsSb photovoltaic detectors，再写 P16112/P16612/P16849 series (with band-pass filter)。副题写 Band-pass filter-integrated IR detectors，括号里列出 3.3 μm, 3.9 μm, 4.26 μm, 4.45 μm, 4.47 μm, 4.71 μm。正文写 Types using a band-pass filter with a center wavelength of 3.3 μm, 3.9 μm, 4.26 µm, 4.47 µm, or 4.71 µm are suitable for gas measurement，这里 µm 是 U+00B5。特性写 High sensitivity、High-speed response、High shunt resistance、Compact, surface mount ceramic package、Compatible with lead-free solder reflow (ceramic package)。应用写 Gas measurement (CH4, CO, CO2, N2O)、Flame monitors (CO2 resonance radiation)。结构表把 P16112-044MF 标成 NEW。窗材料写成 Band-pass filter 4.47 µm。封装 TO-46。冷却 Non-cooled。感光面 0.7 × 0.7。视场 87 degrees。反向电压 1 V。工作温度和贮存温度都是 -40 to +85 °C，° 是 U+00B0。入射光 1 W/mm2。焊接温度是横线。电特性中心波长最小 4440 nm、典型 4470 nm、最大 4500 nm。半高宽典型 67 nm、最大 87 nm。光灵敏度 3.1 mA/W。分流电阻 180 kΩ，Ω 是 U+2126。探测率最小 3.1 × 10^8、典型 6.8 × 10^8。噪声等效功率典型 1.0 × 10-10、最大 2.3 × 10-10。上升时间 15 ns。端子电容 0.5 pF。注 *4 写 VR=0 V, RL=50 Ω, 10 % to 90 %。注 *5 写 VR=0 V, f=1 MHz。外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。P16112 series 图上写 Photosensitive area 0.7 × 0.7、ϕ4.6 ± 0.2、ϕ5.4 ± 0.2、1.47 ± 0.1、12.7 ± 0.5、2.8 ± 0.2、ϕ2.5 ± 0.2、ϕ0.45 Lead。ϕ 是 U+03D5，± 是 U+00B1。图号 KIRDA0284EB。相关产品写评价套件 M16953 和放大器 C4159-01。末页写 Information described in this material is current as of July 2026。目录号写 Cat. No. KIRD1150E09。日期写 Jul. 2026 DN。并写 Created in Japan。记为约 2026 年 7 月。产品页峰值、光灵敏度、探测率、噪声等效功率、上升时间和端子电容对得上手册。手册应用写 Gas measurement 和 Flame monitors，对不上本站的应用标签。没有写 TOF，也没有写飞行时间。这一只是单点中红外探测器，不是按波段成像，所以不放在光谱探测下面。",
      ]),
      page("P16112-047MF", "2026-07", part("P16112-047MF"), [
        bpfBody("P16112-047MF", "4.71 μm", "gas measurement") +
          "一级标题所在区块 class 含 State--New。",
        "规格表元件数 1。感光面 0.7 × 0.7 mm。封装 Metal。封装类别 TO-46 (with BPF)。冷却 Non-cooled。峰值波长典型 4.71 μm (BPF)。截止波长典型 --。光灵敏度典型 2.8 mA/W。探测率典型 6.3 × 10<sup>8</sup> cm・Hz<sup>1/2</sup>/W。噪声等效功率典型 1.1 × 10<sup>-10</sup> W/Hz<sup>1/2</sup>。上升时间典型 15 ns。端子电容典型 0.5 pF。测量条件与 P16112-044MF 相同。光谱图仍是 KIRDB0732.svg，coreimg 时间戳 1785462856128。外形图仍是 KIRDA0284.svg，coreimg 时间戳 1785462856187。相关文档和 P16112-044MF 相同，没有表面贴装注意事项。",
        "索引这一行是第 2 行，newState 是 true。productExp 写 Band-pass filter-integrated IR detector (4.71 μm)。thumbAlt 是 null。缩略图和 P16112-044MF 相同。typeNameSort 写成 P16112-0047MF。峰值的值写成 4.71 μm，显示写成 4.71 μm (BPF)。光灵敏度 2.8 mA/W。探测率 6.3 × 10<sup>8</sup>。噪声等效功率 1.1 × 10<sup>-10</sup>。上升时间 15 ns。手册标 538 KB。",
        "手册结构表把 P16112-047MF 标成 NEW。窗材料 4.71 µm。封装 TO-46。视场 87 degrees。电特性中心波长最小 4680 nm、典型 4710 nm、最大 4740 nm。半高宽典型 72 nm、最大 94 nm。光灵敏度 2.8 mA/W。分流电阻 180 kΩ。探测率最小 2.8 × 10^8、典型 6.3 × 10^8。噪声等效功率典型 1.1 × 10-10、最大 2.5 × 10-10。上升时间 15 ns。端子电容 0.5 pF。手册应用和日期与 P16112-044MF 相同。没有写 TOF。这一只也是单点探测器，不放在光谱探测下面。",
      ]),
      page("P16112-011MA", "2026-07", part("P16112-011MA"), [
        "产品页没有写发布日期。导语写 InAsSb photovoltaic detector。页面标题和 og:title 写成 InAsSb photovoltaic detector P16112-011MA，型号和竖线之间有一个空格。keywords 写了两次 InAsSb photovoltaic detectors，中间是逗号。这一页没有 name=\"description\"。og:description 是空标签，没有 content。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：High sensitivity and high-speed IR detectors (up to 5 μm band)。二级标题下面是一个只含不换行空格的 p，然后是正文。第一句写 The P16112-011MA is an infrared detector that has high sensitivity in the spectral band up to 5 μm.。下一句写 This high sensitivity has been achieved due to Hamamatsu’s unique crystal growth technology and process technology.，撇号是 U+2019。再写 By using a back-illuminated structure, we greatly improved the sensitivity temperature coefficient compared to the front-illuminated type.。末句写 This product is an environmentally friendly infrared detector and does not use lead, mercury, or cadmium, which are substances restricted by the RoHS directive.。特性四条和带通型相同。下载标 Datasheet 423 KB/PDF。面包屑 aria-label 写 InAsSb photovoltaic detector P16112-011MA。主图 src 写成 k_p13243-011ma_pp_xx.jpg.thumb.252.252.jpg。主图没有 alt。没有图注。锚点和带通型相同。相关产品只列出 Amplifier for infrared detector C4159-01。一级标题写 P16112-011MA。这一页没有 State--New。",
        "规格表元件数 1。感光面 0.7 × 0.7 mm。封装 Metal。封装类别 TO-46。冷却 Non-cooled。峰值波长典型 4.1 μm。截止波长典型 5.3 μm。光灵敏度典型 4.5 mA/W。探测率典型 1.0 × 10<sup>9</sup> cm・Hz<sup>1/2</sup>/W。噪声等效功率典型 4.3 × 10<sup>-11</sup> W/Hz<sup>1/2</sup>。上升时间典型 15 ns。端子电容典型 0.5 pF。测量条件写 Ta=25 ℃，Detectivity D*: λ=λp, fc=1200 Hz, Δf=1 Hz。光谱图 data-asset 写成 KIRDB0715.svg，coreimg 文件名写成 kirdb0715.svg，时间戳 1785462845148。外形图仍是 KIRDA0284.svg，coreimg 时间戳 1785462845216。相关文档和 P16112-044MF 相同，没有表面贴装注意事项，有同一份二氧化碳应用笔记。",
        "索引这一行是第 12 行，newState 是 false。productExp 写 High sensitivity and high-speed IR detectors (up to 5 μm band)。thumbAlt 是 null。缩略图文件名是 k_p13243-011ma_pp_xx.jpg。typeNameSort 写成 P16112-0011MA。封装类别 TO-46。截止波长 5.3 μm。峰值 4.1 μm。光灵敏度 4.5 mA/W。探测率 1.0 × 10<sup>9</sup>。噪声等效功率 4.3 × 10<sup>-11</sup>。上升时间 15 ns。手册标 423 KB。",
        "手册 " +
          sheetMa +
          "。文件名是 p16112-011ma_etc_kird1145e.pdf。pdf 信息里的 Title 写 InAsSb photovoltaic detector P16112-011MA, P16612-011CA/CN, P16849-013CN。封面写 InAsSb photovoltaic detector，再写这四个型号。副题和产品页二级标题相同，手册把 µm 写成 U+00B5。正文写 These are infrared detectors that have high sensitivity in the spectral band up to 5 µm.。并写 Windowless types that customers can attach a filter on are also available.。特性写 High sensitivity、High-speed response、High shunt resistance、Compact, surface mount type ceramic package、Compatible with lead-free solder reflow、RoHS compliant (lead, mercury, cadmium free)。应用写 Gas detection (CH4, CO2, CO, etc.)、Radiation thermometers、Flame detection (CO2 resonance radiation)。结构表窗材料写成 Si with AR coating。封装 TO-46。冷却 Non-cooled。感光面 0.7 × 0.7。视场 87 degrees。反向电压 1 V。工作温度和贮存温度都是 -40 to +85 °C。入射光 1 W/mm2。焊接温度是横线。注 *2 写 Reflow soldering, JEDEC J-STD-020 MLS 2，MLS 不是 MSL。电特性峰值 4.1 µm，截止 5.3 µm，光灵敏度 4.5 mA/W，分流电阻 180 kΩ。探测率最小 7.4 × 10^8、典型 1.0 × 10^9。噪声等效功率典型 4.3 × 10-11、最大 6.5 × 10-11。上升时间 15 ns。端子电容 0.5 pF。光谱图例把 P16112-011MA 单独标出，P16612-011CA/CN 和 P16849-013CN 标在另一条曲线上。外形图题写 Dimensional outline (unit: mm)，outline 是单数。图上写 Photosensitive area 0.7 × 0.7、ϕ4.6 ± 0.2、ϕ5.4 ± 0.2、1.47 ± 0.1、12.7 ± 0.5、2.8 ± 0.2、ϕ2.5 ± 0.2、ϕ0.45 Lead。图号 KIRDA0284EB。焊接说明写 Solder temperature: 260 °C (5 s or less, once)。相关产品写放大器 C4159-01。末页写 Information described in this material is current as of July 2026。目录号写 Cat. No. KIRD1145E07。日期写 Jul. 2026 DN。并写 Created in Japan。记为约 2026 年 7 月。产品页峰值、截止、光灵敏度、探测率、噪声等效功率、上升时间和端子电容对得上手册。手册应用写 Gas detection、Radiation thermometers 和 Flame detection，对不上本站的应用标签。没有写 TOF，也没有写飞行时间。这一只是单点中红外探测器，不是按波段成像，所以不放在光谱探测下面。",
      ]),
      page("P16112-033MF", "2026-07", part("P16112-033MF"), [
        bpfBody("P16112-033MF", "3.3 μm", "gas measurement") +
          "正文末句后面还有一个不换行空格，然后是一个只含不换行空格的 p，再才是特性。这一页没有 State--New。",
        "规格表元件数 1。感光面 0.7 × 0.7 mm。封装 Metal。封装类别 TO-46 (with BPF)。冷却 Non-cooled。峰值波长典型 3.3 μm (BPF)。截止波长典型 --。光灵敏度典型 2.8 mA/W。探测率典型 6.5 × 10<sup>8</sup> cm・Hz<sup>1/2</sup>/W。噪声等效功率典型 1.1 × 10<sup>-10</sup> W/Hz<sup>1/2</sup>。上升时间典型 15 ns。端子电容典型 0.5 pF。光谱图仍是 KIRDB0732.svg，coreimg 时间戳 1785462847122。外形图仍是 KIRDA0284.svg，coreimg 时间戳 1785462847186。" +
          docsCommon +
          "表面贴装注意事项 Precautions / Surface mount type products 标 407 KB/PDF，文件名是 kxx-a12029-eng.pdf。" +
          docsTail,
        "索引这一行是第 13 行，newState 是 false。productExp 写 Band-pass filter-integrated IR detector (3.3 μm)。thumbAlt 是 null。缩略图文件名是 k_p16112-033mf_pp_xx.jpg。typeNameSort 写成 P16112-0033MF。峰值的值写成 3.3 μm，显示写成 3.3 μm (BPF)。光灵敏度 2.8 mA/W。探测率 6.5 × 10<sup>8</sup>。噪声等效功率 1.1 × 10<sup>-10</sup>。手册标 538 KB。",
        "手册结构表 P16112-033MF 没有 NEW。窗材料 3.3 µm。封装 TO-46。视场 87 degrees。电特性中心波长最小 3270 nm、典型 3300 nm、最大 3330 nm。半高宽典型 160 nm、最大 180 nm。光灵敏度 2.8 mA/W。分流电阻 180 kΩ。探测率最小 3.2 × 10^8、典型 6.5 × 10^8。噪声等效功率典型 1.1 × 10-10、最大 2.2 × 10-10。产品页峰值写成 3.3 μm。手册中心波长典型写成 3300 nm。手册应用和日期与 P16112-044MF 相同。没有写 TOF。这一只是单点探测器，不放在光谱探测下面。",
      ]),
      page("P16112-039MF", "2026-07", part("P16112-039MF"), [
        bpfBody("P16112-039MF", "3.9 μm", "gas measurement") + "这一页没有 State--New。",
        "规格表元件数 1。感光面 0.7 × 0.7 mm。封装 Metal。封装类别 TO-46 (with BPF)。冷却 Non-cooled。峰值波长典型 3.9 μm (BPF)。截止波长典型 --。光灵敏度典型 3.2 mA/W。探测率典型 7.4 × 10<sup>8</sup> cm・Hz<sup>1/2</sup>/W。噪声等效功率典型写成 9.5 × 11<sup>-11</sup> W/Hz<sup>1/2</sup>，底数印成 11。上升时间典型 15 ns。端子电容典型 0.5 pF。光谱图仍是 KIRDB0732.svg，coreimg 时间戳 1785462848760。外形图仍是 KIRDA0284.svg，coreimg 时间戳 1785462848824。相关文档和 P16112-033MF 相同，有表面贴装注意事项。",
        "索引这一行是第 14 行，newState 是 false。productExp 写 Band-pass filter-integrated IR detector (3.9 μm)。typeNameSort 写成 P16112-0039MF。峰值显示写成 3.9 μm (BPF)。光灵敏度 3.2 mA/W。探测率 7.4 × 10<sup>8</sup>。噪声等效功率的值和显示都写成 9.5 × 11<sup>-11</sup>。手册标 538 KB。",
        "手册结构表窗材料 3.9 µm。封装 TO-46。电特性中心波长最小 3820 nm、典型 3900 nm、最大 3980 nm。半高宽典型 90 nm、最大 110 nm。光灵敏度 3.2 mA/W。分流电阻 180 kΩ。探测率最小 3.7 × 10^8、典型 7.4 × 10^8。噪声等效功率典型在手册第 3 页也印成 9.5 × 11-11，最大 1.9 × 10-10。同一页 P16849-012CF 的噪声等效功率印成 9.5 × 10-11。产品页和手册这一行都按印出来的 11 记录。手册应用和日期与 P16112-044MF 相同。没有写 TOF。这一只是单点探测器，不放在光谱探测下面。",
      ]),
      page("P16112-043MF", "2026-07", part("P16112-043MF"), [
        bpfBody("P16112-043MF", "4.26 μm", "gas measurement") + "这一页没有 State--New。",
        "规格表元件数 1。感光面 0.7 × 0.7 mm。封装 Metal。封装类别 TO-46 (with BPF)。冷却 Non-cooled。峰值波长典型 4.26 μm (BPF)。截止波长典型 --。光灵敏度典型 3.2 mA/W。探测率典型 7.4 × 10<sup>8</sup> cm・Hz<sup>1/2</sup>/W。噪声等效功率典型写成 9.5 × 11<sup>-11</sup> W/Hz<sup>1/2</sup>，底数印成 11。上升时间典型 15 ns。端子电容典型 0.5 pF。光谱图仍是 KIRDB0732.svg，coreimg 时间戳 1785462850335。外形图仍是 KIRDA0284.svg，coreimg 时间戳 1785462850398。相关文档和 P16112-044MF 相同，没有表面贴装注意事项。",
        "索引这一行是第 15 行，newState 是 false。productExp 写 Band-pass filter-integrated IR detector (4.26 μm)。typeNameSort 写成 P16112-0043MF。峰值显示写成 4.26 μm (BPF)。光灵敏度 3.2 mA/W。探测率 7.4 × 10<sup>8</sup>。噪声等效功率写成 9.5 × 11<sup>-11</sup>。手册标 538 KB。",
        "手册结构表窗材料 4.26 µm。封装 TO-46。电特性中心波长最小 4217 nm、典型 4260 nm、最大 4303 nm。半高宽典型 140 nm、最大 160 nm。光灵敏度 3.2 mA/W。分流电阻 180 kΩ。探测率最小 3.7 × 10^8、典型 7.4 × 10^8。噪声等效功率典型在手册第 3 页也印成 9.5 × 11-11，最大 1.9 × 10-10。产品页和手册这一行都按印出来的 11 记录。手册应用和日期与 P16112-044MF 相同。没有写 TOF。这一只是单点探测器，不放在光谱探测下面。",
      ]),
      page("P16112-045MF", "2026-07", part("P16112-045MF"), [
        "产品页没有写发布日期。导语写 InAsSb photovoltaic detector。页面标题和 og:title 写成 InAsSb photovoltaic detector P16112-045MF，型号和竖线之间有一个空格。keywords 写了两次 InAsSb photovoltaic detectors，中间是逗号。这一页没有 name=\"description\"。og:description 是空标签，没有 content。型号区 class 含 Type--Migration。二级标题写 Band-pass filter-integrated IR detector (4.45 μm)。二级标题下面是一个只含不换行空格的 p，然后是正文。第一句和另外几只带通型相同，型号是 P16112-045MF，The 后面是不换行空格。中心波长句写 It is a band-pass ﬁlters with center wavelength of 4.45 μm.，4.45 和 μm 之间是不换行空格。用途句写 Product using this ﬁlter is suitable for flame monitoring.。特性四条相同。下载标 Datasheet 538 KB/PDF。主图和另外几只带通型共用 k_p16112-033mf_pp_xx.jpg 的 rendition。主图没有 alt。相关产品只列出 C4159-01。一级标题写 P16112-045MF。这一页没有 State--New。",
        "规格表元件数 1。感光面 0.7 × 0.7 mm。封装 Metal。封装类别 TO-46 (with BPF)。冷却 Non-cooled。峰值波长典型 4.5 μm (BPF)。截止波长典型 --。光灵敏度典型 3.7 mA/W。探测率典型 8.6 × 10<sup>8</sup> cm・Hz<sup>1/2</sup>/W。噪声等效功率典型 8.2 × 10<sup>-11</sup> W/Hz<sup>1/2</sup>。上升时间典型 15 ns。端子电容典型 0.5 pF。产品页二级标题和正文写 4.45 μm。规格表峰值写成 4.5 μm (BPF)。光谱图 data-asset 写成 KIRDB0753.svg，coreimg 文件名写成 kirdb0753.svg，时间戳 1785462854695。外形图仍是 KIRDA0284.svg，coreimg 时间戳 1785462854758。相关文档和 P16112-044MF 相同，没有表面贴装注意事项。",
        "索引这一行是第 16 行，newState 是 false。productExp 写 Band-pass filter-integrated IR detector (4.45 μm)。typeNameSort 写成 P16112-0045MF。峰值的值写成 4.5 μm，显示写成 4.5 μm (BPF)。光灵敏度 3.7 mA/W。探测率 8.6 × 10<sup>8</sup>。噪声等效功率 8.2 × 10<sup>-11</sup>。手册标 538 KB。",
        "手册把 P16112-045MF 放在 For flame monitors。窗材料 4.45 µm。封装 TO-46。视场 87 degrees。电特性中心波长最小 4400 nm、典型 4450 nm、最大 4500 nm。半高宽典型 350 nm、最大 400 nm。光灵敏度 3.7 mA/W。分流电阻 18 kΩ。探测率最小 4.3 × 10^8、典型 8.6 × 10^8。噪声等效功率典型 8.2 × 10-11、最大 1.6 × 10-10。上升时间 15 ns。端子电容 0.5 pF。产品页峰值写成 4.5 μm。手册中心波长典型写成 4450 nm。手册应用写 Flame monitors (CO2 resonance radiation)，对不上本站的应用标签。没有写 TOF，也没有写飞行时间。这一只是单点中红外探测器，不是按波段成像，所以不放在光谱探测下面。P16612 是别的前缀，下一页再写。",
      ]),
    ],
  },
  {
    id: "p16612",
    date: "2026-07",
    companyId: "hamamatsu",
    category: "product",
    title: "P16612：滨松表面贴装 InAsSb 光伏红外探测器",
    summary:
      "八只产品页都没有写发布日期。带通滤光片六只的手册是 p16612-033cf_etc_kird1150e.pdf，末页写 Cat. No. KIRD1150E09 和 Jul. 2026 DN，并写 Information described in this material is current as of July 2026。P16612-011CA 和 P16612-011CN 的手册是 p16112-011ma_etc_kird1145e.pdf，末页写 Cat. No. KIRD1145E07 和 Jul. 2026 DN，也写 current as of July 2026。两份都记为约 2026 年 7 月。索引把 P16612-044CF 和 P16612-047CF 标成新，分别是第 3 行和第 4 行。八只感光面都是 0.7 × 0.7 mm，封装都是 Ceramic，都是表面贴装，都不制冷。六只带通型截止波长写成 --。P16612-011CA 和 P16612-011CN 峰值 4.1 μm，截止 5.3 μm。",
    applications: [],
    technologies: [],
    models: [
      page("P16612-044CF", "2026-07", part("P16612-044CF"), [
        cfBody("P16612-044CF", "4.47 μm", "gas measurement") +
          "一级标题所在区块 class 含 State--New。",
        "规格表元件数 1。感光面 0.7 × 0.7 mm，乘号是 U+00D7。封装 Ceramic。封装类别 Surface mount type，下一行写 (with BPF)。冷却 Non-cooled。峰值波长典型 4.47 μm (BPF)。截止波长典型 --。光灵敏度典型 3.1 mA/W。探测率典型 6.8 × 10<sup>8</sup> cm・Hz<sup>1/2</sup>/W，× 是 U+00D7，中间的点是 U+30FB。噪声等效功率典型 1.0 × 10<sup>-10</sup> W/Hz<sup>1/2</sup>。上升时间典型 15 ns。端子电容典型 0.5 pF。测量条件写 Ta=25 ℃，℃ 是 U+2103，Detectivity D*: λ=λp, fc=1200 Hz, Δf=1 Hz。光谱图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_15_new_Product_graph_svg/KIRDB0732.svg。coreimg 文件名写成小写 kirdb0732.svg，时间戳 1785462869504。光谱图没有 alt。外形图题写 Dimensional outline (unit: mm)。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KIRDA0288.svg。coreimg 文件名写成小写 kirda0288.svg，时间戳 1785462869565。外形图没有 alt。" +
          docsCommon +
          docsSmt +
          docsTail,
        "索引一级标题写 InAsSb photovoltaic detectors。页面标题写 InAsSb photovoltaic detectors | Hamamatsu Photonics。说明写 InAsSb photovoltaic detectors deliver high sensitivity within 5 μm, 8 μm, and 11 μm.。这一行是第 3 行，newState 是 true。productName 写 InAsSb photovoltaic detector。productExp 写 Band-pass filter-integrated IR detector (4.47 μm)。thumbAlt 是 null。缩略图文件名是 k_p16612-033cf_pp_xx.jpg。typeNameSort 写成 P16612-0044CF。封装 Ceramic。封装类别的值写成 Surface mount type<br>(with，显示写成 Surface mount type<br>(with BPF)。冷却 Non-cooled。截止波长 --。峰值的值写成 4.47 μm，显示写成 4.47 μm (BPF)。光灵敏度 3.1 mA/W。探测率 6.8 × 10<sup>8</sup>。噪声等效功率 1.0 × 10<sup>-10</sup>。上升时间 15 ns。端子电容 0.5 pF。手册标 538 KB。索引地址 " +
          index +
          "。联系地址末尾没有 .html。P16112 已经单独成页。其余七只 P16612 是同一前缀，放在这一页。P16849、P17442、P18062、P11120、P13243、P16113、P16114 和 P16702 是别的前缀，不放进这一页。",
        "手册 " +
          sheetBpf +
          "。文件名是 p16612-033cf_etc_kird1150e.pdf。封面写 InAsSb photovoltaic detectors，再写 P16112/P16612/P16849 series (with band-pass filter)。结构表把 P16612-044CF 标成 NEW。窗材料写成 Band-pass filter 4.47 µm，µm 是 U+00B5。封装 Ceramic。冷却 Non-cooled。感光面 0.7 × 0.7。视场 86 degrees。反向电压 1 V。工作温度和贮存温度都是 -40 to +85 °C，° 是 U+00B0。入射光 1 W/mm2。焊接温度 240 (twice)，标 *3。注 *3 写 Reflow soldering, JEDEC J-STD-020 MSL 2。电特性中心波长最小 4440 nm、典型 4470 nm、最大 4500 nm。半高宽典型 67 nm、最大 87 nm。光灵敏度 3.1 mA/W。分流电阻 180 kΩ，Ω 是 U+2126。探测率最小 3.1 × 10^8、典型 6.8 × 10^8。噪声等效功率典型 1.0 × 10-10、最大 2.3 × 10-10。上升时间 15 ns。端子电容 0.5 pF。外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。P16612 series 图上写 Photosensitive area 0.7 × 0.7、2.6 ± 0.2、2 ± 0.15、Index mark、Band-pass filter、Photosensitive surface、0.25 ± 0.1、0.55 ± 0.1。± 是 U+00B1。图号 KIRDA0288EB。包装写 Reel (conforms to JEITA ET-7200)。P16612-044CF/-047CF 数量 100 pcs/reel。手册应用写 Gas measurement (CH4, CO, CO2, N2O) 和 Flame monitors (CO2 resonance radiation)，对不上本站的应用标签。末页写 Information described in this material is current as of July 2026。目录号写 Cat. No. KIRD1150E09。日期写 Jul. 2026 DN。并写 Created in Japan。记为约 2026 年 7 月。产品页峰值、光灵敏度、探测率、噪声等效功率、上升时间和端子电容对得上手册。没有写 TOF，也没有写飞行时间。这一只是单点中红外探测器，不是按波段成像，所以不放在光谱探测下面。",
      ]),
      page("P16612-047CF", "2026-07", part("P16612-047CF"), [
        cfBody("P16612-047CF", "4.71 μm", "gas measurement") +
          "一级标题所在区块 class 含 State--New。",
        "规格表元件数 1。感光面 0.7 × 0.7 mm。封装 Ceramic。封装类别 Surface mount type (with BPF)。冷却 Non-cooled。峰值波长典型 4.71 μm (BPF)。截止波长典型 --。光灵敏度典型 2.8 mA/W。探测率典型 6.3 × 10<sup>8</sup> cm・Hz<sup>1/2</sup>/W。噪声等效功率典型 1.1 × 10<sup>-10</sup> W/Hz<sup>1/2</sup>。上升时间典型 15 ns。端子电容典型 0.5 pF。测量条件与 P16612-044CF 相同。光谱图仍是 KIRDB0732.svg，coreimg 时间戳 1785462873705。外形图仍是 KIRDA0288.svg，coreimg 时间戳 1785462873777。相关文档和 P16612-044CF 相同，有表面贴装注意事项。",
        "索引这一行是第 4 行，newState 是 true。productExp 写 Band-pass filter-integrated IR detector (4.71 μm)。thumbAlt 是 null。缩略图和 P16612-044CF 相同。typeNameSort 写成 P16612-0047CF。峰值的值写成 4.71 μm，显示写成 4.71 μm (BPF)。光灵敏度 2.8 mA/W。探测率 6.3 × 10<sup>8</sup>。噪声等效功率 1.1 × 10<sup>-10</sup>。手册标 538 KB。",
        "手册结构表把 P16612-047CF 标成 NEW。窗材料 4.71 µm。封装 Ceramic。视场 86 degrees。电特性中心波长最小 4680 nm、典型 4710 nm、最大 4740 nm。半高宽典型 72 nm、最大 94 nm。光灵敏度 2.8 mA/W。分流电阻 180 kΩ。探测率最小 2.8 × 10^8、典型 6.3 × 10^8。噪声等效功率典型 1.1 × 10-10、最大 2.5 × 10-10。包装数量 100 pcs/reel。手册应用和日期与 P16612-044CF 相同。没有写 TOF。这一只也是单点探测器，不放在光谱探测下面。",
      ]),
      page("P16612-011CA", "2026-07", part("P16612-011CA"), [
        "产品页没有写发布日期。导语写 InAsSb photovoltaic detector。页面标题和 og:title 写成 InAsSb photovoltaic detector P16612-011CA，型号和竖线之间有一个空格。keywords 写了两次 InAsSb photovoltaic detectors，中间是逗号。这一页没有 name=\"description\"。og:description 是空标签，没有 content。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：High sensitivity and high-speed IR detector (up to 5 μm band)。detector 是单数。二级标题下面是一个只含不换行空格的 p，然后是正文。第一句写 The P16612-011CA is an infrared detector that has high sensitivity in the spectral band up to 5 μm.。下一句写 This high sensitivity has been achieved due to Hamamatsu’s unique crystal growth technology and process technology.，撇号是 U+2019。再写 By using a back-illuminated structure, we greatly improved the sensitivity temperature coefficient compared to the front-illuminated type.。末句写 This product is an environmentally friendly infrared detector and does not use lead, mercury, or cadmium, which are substances restricted by the RoHS directive.。正文后面又是一个只含不换行空格的 p，然后才是特性。特性六条：High sensitivity、High-speed response、High shunt resistance、Compact, surface mount type ceramic package、Compatible with lead-free solder reflow、RoHS compliant (lead, mercury, cadmium free)。这里的 reflow 没有连字。下载标 Datasheet 423 KB/PDF。主图 src 写成 k_p16612-011ca_pp_xx.jpg.thumb.252.252.jpg。主图没有 alt。相关产品只列出 C4159-01。一级标题写 P16612-011CA。这一页没有 State--New。",
        "规格表元件数 1。感光面 0.7 × 0.7 mm。封装 Ceramic。封装类别 Surface mount type。冷却 Non-cooled。峰值波长典型 4.1 μm。截止波长典型 5.3 μm。光灵敏度典型 4.5 mA/W。探测率典型 1.0 × 10<sup>9</sup> cm・Hz<sup>1/2</sup>/W。噪声等效功率典型 4.3 × 10<sup>-11</sup> W/Hz<sup>1/2</sup>。上升时间典型 15 ns。端子电容典型 0.5 pF。测量条件写 Ta=25 ℃，Detectivity D*: λ=λp, fc=1200 Hz, Δf=1 Hz。光谱图 data-asset 写成 KIRDB0715.svg，coreimg 文件名写成 kirdb0715.svg，时间戳 1785462860947。外形图 data-asset 写成 KIRDA0281.svg，coreimg 文件名写成 kirda0281.svg，时间戳 1785462861069。相关文档和 P16612-044CF 相同，有表面贴装注意事项和同一份二氧化碳应用笔记。",
        "索引这一行是第 19 行，newState 是 false。productExp 写 High sensitivity and high-speed IR detector (up to 5 μm band)，detector 是单数。thumbAlt 是 null。缩略图文件名是 k_p16612-011ca_pp_xx.jpg。typeNameSort 写成 P16612-0011CA。封装类别的值写成 Surface mount，显示写成 Surface mount type。截止波长 5.3 μm。峰值的值写成 4.1，显示写成 4.1 μm。光灵敏度 4.5 mA/W。探测率 1.0 × 10<sup>9</sup>。噪声等效功率 4.3 × 10<sup>-11</sup>。手册标 423 KB。",
        "手册 " +
          sheetMa +
          "。文件名是 p16112-011ma_etc_kird1145e.pdf。封面写 P16112-011MA、P16612-011CA/CN 和 P16849-013CN。结构表 P16612-011CA 窗材料写成 Si with AR coating。封装 Ceramic。冷却 Non-cooled。感光面 0.7 × 0.7。视场 86 degrees。反向电压 1 V。工作温度和贮存温度都是 -40 to +85 °C。入射光 1 W/mm2。焊接温度 240 (twice)。电特性与 P16112-011MA 同一行：峰值 4.1 µm，截止 5.3 µm，光灵敏度 4.5 mA/W，分流电阻 180 kΩ，探测率最小 7.4 × 10^8、典型 1.0 × 10^9，噪声等效功率典型 4.3 × 10-11、最大 6.5 × 10-11，上升时间 15 ns，端子电容 0.5 pF。外形图题写 Dimensional outline (unit: mm)，outline 是单数。P16612-011CA 图上写 Photosensitive area 0.7 × 0.7、2.6 ± 0.2、2 ± 0.15、Index mark、Window、0.3、Photosensitive surface、0.25 ± 0.1、0.55 ± 0.1、1.3 ± 0.13。图号 KIRDA0281EB。包装数量 500 pcs/reel。回流焊峰值 240 °C max.。手册应用写 Gas detection、Radiation thermometers 和 Flame detection，对不上本站的应用标签。末页写 Cat. No. KIRD1145E07 和 Jul. 2026 DN。记为约 2026 年 7 月。产品页峰值、截止、光灵敏度、探测率、噪声等效功率、上升时间和端子电容对得上手册。没有写 TOF，也没有写飞行时间。这一只是单点中红外探测器，不是按波段成像，所以不放在光谱探测下面。",
      ]),
      page("P16612-011CN", "2026-07", part("P16612-011CN"), [
        "产品页没有写发布日期。导语写 InAsSb photovoltaic detector。页面标题和 og:title 写成 InAsSb photovoltaic detector P16612-011CN，型号和竖线之间有一个空格。keywords 写 InAsSb photovoltaic detectors，只写一次。这一页没有 name=\"description\"。og:description 是空标签，没有 content。型号区 class 含 Type--Migration。二级标题和 P16612-011CA 相同，detector 是单数。二级标题下面是一个只含不换行空格的 p，然后是正文。第一句写 The P16612-011CN is an infrared detector that has high sensitivity in the spectral band up to 5 μm.。背照式那一句后面是不换行空格，再写 This is a windowless type that the customer can install a filter on.。末句和 P16612-011CA 相同。特性六条也相同。下载标 Datasheet 423 KB/PDF。主图 src 写成 k_p16613-011cn_pp_xx.jpg.thumb.252.252.jpg，文件名是 P16613，不是 P16612。主图 alt 写 Infrared LED product photo。相关产品只列出 C4159-01。一级标题写 P16612-011CN。这一页没有 State--New。",
        "规格表和 P16612-011CA 相同：元件数 1，感光面 0.7 × 0.7 mm，封装 Ceramic，封装类别 Surface mount type，冷却 Non-cooled，峰值 4.1 μm，截止 5.3 μm，光灵敏度 4.5 mA/W，探测率 1.0 × 10<sup>9</sup>，噪声等效功率 4.3 × 10<sup>-11</sup>，上升时间 15 ns，端子电容 0.5 pF。光谱图仍是 KIRDB0715.svg，coreimg 时间戳 1785462863549。外形图 data-asset 写成 KIRDA0285.svg，coreimg 文件名写成 kirda0285.svg，时间戳 1785462863619。相关文档和 P16612-011CA 相同。",
        "索引这一行是第 20 行，newState 是 false。productExp 和 P16612-011CA 相同。thumbAlt 写 Infrared LED product photo。缩略图文件名是 k_p16613-011cn_pp_xx.jpg。typeNameSort 写成 P16612-0011CN。封装类别的值写成 Surface mount，显示写成 Surface mount type。截止 5.3 μm。峰值 4.1 μm。光灵敏度 4.5 mA/W。手册标 423 KB。",
        "手册结构表 P16612-011CN 窗材料写成 None。封装 Ceramic。视场 86 degrees。电特性与 P16612-011CA 同一行。外形图上写 Photosensitive area 0.7 × 0.7、2.6 ± 0.2、2 ± 0.15、Index mark、Photosensitive surface、0.25 ± 0.1、0.55 ± 0.1、1.3 ± 0.13。图上没有写 Window。图号 KIRDA0285EC。包装数量 500 pcs/reel。手册注 *1 在带通手册里写 For windowless and AR coating types, refer to the P16612-011CN datasheet.，这里的文件名指向 011CN，实际这份手册同时写了 011CA 和 011CN。手册应用和日期与 P16612-011CA 相同。没有写 TOF。这一只是单点探测器，不放在光谱探测下面。",
      ]),
      page("P16612-033CF", "2026-07", part("P16612-033CF"), [
        cfBody("P16612-033CF", "3.3 μm", "gas measurement") +
          "正文末句后面还有一个不换行空格。这一页没有 State--New。",
        "规格表元件数 1。感光面 0.7 × 0.7 mm。封装 Ceramic。封装类别 Surface mount type (with BPF)。冷却 Non-cooled。峰值波长典型 3.3 μm (BPF)。截止波长典型 --。光灵敏度典型 2.8 mA/W。探测率典型 6.5 × 10<sup>8</sup> cm・Hz<sup>1/2</sup>/W。噪声等效功率典型 1.1 × 10<sup>-10</sup> W/Hz<sup>1/2</sup>。上升时间典型 15 ns。端子电容典型 0.5 pF。光谱图仍是 KIRDB0732.svg，coreimg 时间戳 1785462865038。外形图仍是 KIRDA0288.svg，coreimg 时间戳 1785462865097。相关文档和 P16612-044CF 相同。",
        "索引这一行是第 21 行，newState 是 false。productExp 写 Band-pass filter-integrated IR detector (3.3 μm)。thumbAlt 是 null。缩略图文件名是 k_p16612-033cf_pp_xx.jpg。typeNameSort 写成 P16612-0033CF。峰值显示写成 3.3 μm (BPF)。光灵敏度 2.8 mA/W。探测率 6.5 × 10<sup>8</sup>。噪声等效功率 1.1 × 10<sup>-10</sup>。手册标 538 KB。",
        "手册结构表 P16612-033CF 没有 NEW。窗材料 3.3 µm。封装 Ceramic。视场 86 degrees。电特性中心波长最小 3270 nm、典型 3300 nm、最大 3330 nm。半高宽典型 160 nm、最大 180 nm。光灵敏度 2.8 mA/W。分流电阻 180 kΩ。探测率最小 3.2 × 10^8、典型 6.5 × 10^8。噪声等效功率典型 1.1 × 10-10、最大 2.2 × 10-10。包装数量 500 pcs/reel。产品页峰值写成 3.3 μm。手册中心波长典型写成 3300 nm。手册应用和日期与 P16612-044CF 相同。没有写 TOF。这一只是单点探测器，不放在光谱探测下面。",
      ]),
      page("P16612-039CF", "2026-07", part("P16612-039CF"), [
        cfBody("P16612-039CF", "3.9 μm", "gas measurement") + "这一页没有 State--New。",
        "规格表元件数 1。感光面 0.7 × 0.7 mm。封装 Ceramic。封装类别 Surface mount type (with BPF)。冷却 Non-cooled。峰值波长典型 3.9 μm (BPF)。截止波长典型 --。光灵敏度典型 3.2 mA/W。探测率典型 7.4 × 10<sup>8</sup> cm・Hz<sup>1/2</sup>/W。噪声等效功率典型写成 9.5 × 11<sup>-11</sup> W/Hz<sup>1/2</sup>，底数印成 11。上升时间典型 15 ns。端子电容典型 0.5 pF。光谱图仍是 KIRDB0732.svg，coreimg 时间戳 1785462866496。外形图仍是 KIRDA0288.svg，coreimg 时间戳 1785462866582。相关文档和 P16612-044CF 相同。",
        "索引这一行是第 22 行，newState 是 false。productExp 写 Band-pass filter-integrated IR detector (3.9 μm)。typeNameSort 写成 P16612-0039CF。峰值显示写成 3.9 μm (BPF)。光灵敏度 3.2 mA/W。探测率 7.4 × 10<sup>8</sup>。噪声等效功率的值和显示都写成 9.5 × 11<sup>-11</sup>。手册标 538 KB。",
        "手册结构表窗材料 3.9 µm。封装 Ceramic。电特性中心波长最小 3820 nm、典型 3900 nm、最大 3980 nm。半高宽典型 90 nm、最大 110 nm。光灵敏度 3.2 mA/W。分流电阻 180 kΩ。探测率最小 3.7 × 10^8、典型 7.4 × 10^8。噪声等效功率典型在手册第 3 页也印成 9.5 × 11-11，最大 1.9 × 10-10。同一页 P16849-012CF 的噪声等效功率印成 9.5 × 10-11。产品页和手册这一行都按印出来的 11 记录。包装数量 500 pcs/reel。手册应用和日期与 P16612-044CF 相同。没有写 TOF。这一只是单点探测器，不放在光谱探测下面。",
      ]),
      page("P16612-043CF", "2026-07", part("P16612-043CF"), [
        cfBody("P16612-043CF", "4.26 μm", "gas measurement") + "这一页没有 State--New。",
        "规格表元件数 1。感光面 0.7 × 0.7 mm。封装 Ceramic。封装类别 Surface mount type (with BPF)。冷却 Non-cooled。峰值波长典型 4.26 μm (BPF)。截止波长典型 --。光灵敏度典型 3.2 mA/W。探测率典型 7.4 × 10<sup>8</sup> cm・Hz<sup>1/2</sup>/W。噪声等效功率典型写成 9.5 × 11<sup>-11</sup> W/Hz<sup>1/2</sup>，底数印成 11。上升时间典型 15 ns。端子电容典型 0.5 pF。光谱图仍是 KIRDB0732.svg，coreimg 时间戳 1785462868078。外形图仍是 KIRDA0288.svg，coreimg 时间戳 1785462868140。相关文档和 P16612-044CF 相同。",
        "索引这一行是第 23 行，newState 是 false。productExp 写 Band-pass filter-integrated IR detector (4.26 μm)。typeNameSort 写成 P16612-0043CF。峰值显示写成 4.26 μm (BPF)。光灵敏度 3.2 mA/W。探测率 7.4 × 10<sup>8</sup>。噪声等效功率写成 9.5 × 11<sup>-11</sup>。手册标 538 KB。",
        "手册结构表窗材料 4.26 µm。封装 Ceramic。电特性中心波长最小 4217 nm、典型 4260 nm、最大 4303 nm。半高宽典型 140 nm、最大 160 nm。光灵敏度 3.2 mA/W。分流电阻 180 kΩ。探测率最小 3.7 × 10^8、典型 7.4 × 10^8。噪声等效功率典型在手册第 3 页也印成 9.5 × 11-11，最大 1.9 × 10-10。产品页和手册这一行都按印出来的 11 记录。包装数量 500 pcs/reel。手册应用和日期与 P16612-044CF 相同。没有写 TOF。这一只是单点探测器，不放在光谱探测下面。",
      ]),
      page("P16612-045CF", "2026-07", part("P16612-045CF"), [
        "产品页没有写发布日期。导语写 InAsSb photovoltaic detector。页面标题和 og:title 写成 InAsSb photovoltaic detector P16612-045CF，型号和竖线之间有一个空格。keywords 写了两次 InAsSb photovoltaic detectors，中间是逗号。这一页没有 name=\"description\"。og:description 是空标签，没有 content。型号区 class 含 Type--Migration。二级标题写 Band-pass filter-integrated IR detector (4.45 μm)。二级标题下面是一个只含不换行空格的 p，然后是正文。第一句和另外几只带通型相同，型号是 P16612-045CF，The 后面是不换行空格。中心波长句写 It is a band-pass ﬁlters with center wavelength of 4.45 μm.，4.45 和 μm 之间是不换行空格。用途句写 Product using this ﬁlter is suitable for flame monitoring.。特性五条和另外几只陶瓷带通型相同，最后一条写成 reﬂow，ﬂ 是连字 U+FB02。下载标 Datasheet 538 KB/PDF。主图和另外几只带通型共用 k_p16612-033cf_pp_xx.jpg.thumb.252.252.jpg。主图没有 alt。相关产品只列出 C4159-01。一级标题写 P16612-045CF。这一页没有 State--New。",
        "规格表元件数 1。感光面 0.7 × 0.7 mm。封装 Ceramic。封装类别 Surface mount type (with BPF)。冷却 Non-cooled。峰值波长典型 4.5 μm (BPF)。截止波长典型 --。光灵敏度典型 3.7 mA/W。探测率典型 8.6 × 10<sup>8</sup> cm・Hz<sup>1/2</sup>/W。噪声等效功率典型 8.2 × 10<sup>-11</sup> W/Hz<sup>1/2</sup>。上升时间典型 15 ns。端子电容典型 0.5 pF。产品页二级标题和正文写 4.45 μm。规格表峰值写成 4.5 μm (BPF)。光谱图 data-asset 写成 KIRDB0753.svg，coreimg 文件名写成 kirdb0753.svg，时间戳 1785462871361。外形图仍是 KIRDA0288.svg，coreimg 时间戳 1785462871610。相关文档和 P16612-044CF 相同。",
        "索引这一行是第 24 行，newState 是 false。productExp 写 Band-pass filter-integrated IR detector (4.45 μm)。typeNameSort 写成 P16612-0045CF。峰值的值写成 4.5 μm，显示写成 4.5 μm (BPF)。光灵敏度 3.7 mA/W。探测率 8.6 × 10<sup>8</sup>。噪声等效功率 8.2 × 10<sup>-11</sup>。手册标 538 KB。",
        "手册把 P16612-045CF 放在 For flame monitors。窗材料 4.45 µm。封装 Ceramic。视场 86 degrees。电特性中心波长最小 4400 nm、典型 4450 nm、最大 4500 nm。半高宽典型 350 nm、最大 400 nm。光灵敏度 3.7 mA/W。分流电阻 18 kΩ。探测率最小 4.3 × 10^8、典型 8.6 × 10^8。噪声等效功率典型 8.2 × 10-11、最大 1.6 × 10-10。上升时间 15 ns。端子电容 0.5 pF。包装数量 500 pcs/reel。产品页峰值写成 4.5 μm。手册中心波长典型写成 4450 nm。手册应用写 Flame monitors (CO2 resonance radiation)，对不上本站的应用标签。没有写 TOF，也没有写飞行时间。这一只是单点中红外探测器，不是按波段成像，所以不放在光谱探测下面。P16849 是别的前缀，下一页再写。",
      ]),
    ],
  },
];
