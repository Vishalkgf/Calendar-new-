const fixedDDMM = [
  { DDMM: "0101", msg: "New Year's Day", id: "ny_fixed", catagary: "international" },
  { DDMM: "0401", msg: "World Braille Day", id: "wbd_fixed", catagary: "international" },
  { DDMM: "1201", msg: "National Youth Day / Swami Vivekananda Jayanti", id: "nyd_fixed", catagary: "national" },
  { DDMM: "1401", msg: "Makar Sankranti / Pongal (usual)", id: "ms_fixed", catagary: "festival" },
  { DDMM: "2301", msg: "Parakram Diwas (Subhas Chandra Bose Jayanti)", id: "pd_fixed", catagary: "national" },
  { DDMM: "2501", msg: "National Voters' Day", id: "nvd_fixed", catagary: "national" },
  { DDMM: "2601", msg: "Republic Day", id: "rd_fixed", catagary: "national" },
  { DDMM: "3001", msg: "Martyrs' Day (Shaheed Diwas)", id: "md_fixed", catagary: "national" },
  { DDMM: "0402", msg: "World Cancer Day", id: "wcd_fixed", catagary: "international" },
  { DDMM: "1402", msg: "Valentine's Day", id: "vd_fixed", catagary: "special" },
  { DDMM: "1902", msg: "Chhatrapati Shivaji Maharaj Jayanti", id: "smj_fixed", catagary: "national" },
  { DDMM: "2802", msg: "National Science Day", id: "nsd_fixed", catagary: "national" },
  { DDMM: "0803", msg: "International Women's Day", id: "iwd_fixed", catagary: "international" },
  { DDMM: "2103", msg: "World Forestry Day", id: "wfd_fixed", catagary: "international" },
  { DDMM: "2203", msg: "World Water Day", id: "wwd_fixed", catagary: "international" },
  { DDMM: "0704", msg: "World Health Day", id: "whd_fixed", catagary: "international" },
  { DDMM: "1404", msg: "Ambedkar Jayanti / Baisakhi", id: "amb_fixed", catagary: "festival" },
  { DDMM: "2204", msg: "Earth Day", id: "ed_fixed", catagary: "international" },
  { DDMM: "0105", msg: "International Labour Day / Maharashtra Day", id: "ld_fixed", catagary: "national" },
  { DDMM: "1105", msg: "National Technology Day", id: "ntd_fixed", catagary: "national" },
  { DDMM: "3105", msg: "World No Tobacco Day", id: "wnt_fixed", catagary: "international" },
  { DDMM: "0506", msg: "World Environment Day", id: "wed_fixed", catagary: "international" },
  { DDMM: "2106", msg: "International Yoga Day", id: "iyd_fixed", catagary: "international" },
  { DDMM: "0107", msg: "National Doctors' Day", id: "ndd_fixed", catagary: "national" },
  { DDMM: "1107", msg: "World Population Day", id: "wpd_fixed", catagary: "international" },
  { DDMM: "2607", msg: "Kargil Vijay Diwas", id: "kvd_fixed", catagary: "national" },
  { DDMM: "1508", msg: "Independence Day", id: "id_fixed", catagary: "national" },
  { DDMM: "2908", msg: "National Sports Day", id: "nsd_aug_fixed", catagary: "national" },
  { DDMM: "0509", msg: "Teachers' Day", id: "td_fixed", catagary: "special" },
  { DDMM: "1409", msg: "Hindi Diwas", id: "hd_fixed", catagary: "national" },
  { DDMM: "1609", msg: "World Ozone Day", id: "wod_fixed", catagary: "international" },
  { DDMM: "2109", msg: "International Day of Peace", id: "idp_fixed", catagary: "international" },
  { DDMM: "0210", msg: "Gandhi Jayanti", id: "gj_fixed", catagary: "national" },
  { DDMM: "2410", msg: "United Nations Day", id: "und_fixed", catagary: "international" },
  { DDMM: "3110", msg: "National Unity Day", id: "nud_fixed", catagary: "national" },
  { DDMM: "1411", msg: "Children's Day", id: "cd_nov_fixed", catagary: "special" },
  { DDMM: "2611", msg: "Constitution Day (Samvidhan Divas)", id: "cd_fixed", catagary: "national" },
  { DDMM: "0112", msg: "World AIDS Day", id: "wad_fixed", catagary: "international" },
  { DDMM: "0412", msg: "Indian Navy Day", id: "ind_fixed", catagary: "national" },
  { DDMM: "1012", msg: "Human Rights Day", id: "hrd_fixed", catagary: "international" },
  { DDMM: "2212", msg: "National Mathematics Day", id: "nmd_fixed", catagary: "national" },
  { DDMM: "2512", msg: "Christmas Day", id: "xms_fixed", catagary: "festival" }
];

console.log(fixedDDMM.length)

for (var i = 0; i < fixedDDMM.length; i++) {
  public_deta.push(fixedDDMM[i])
}

console.log(public_deta)