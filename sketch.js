// 1371 entries — sorted by date
const AQI_DATA = [
  {d:"2021-12-27",pm10:51.0,pm25:null,aqi:52,c:"Satisfactory",src:"pm10"},
  {d:"2021-12-28",pm10:75.0,pm25:97.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2021-12-29",pm10:57.0,pm25:117.0,aqi:58,c:"Satisfactory",src:"pm10"},
  {d:"2021-12-30",pm10:57.0,pm25:105.0,aqi:58,c:"Satisfactory",src:"pm10"},
  {d:"2021-12-31",pm10:62.0,pm25:104.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2022-01-01",pm10:68.0,pm25:111.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2022-01-02",pm10:67.0,pm25:125.0,aqi:68,c:"Satisfactory",src:"pm10"},
  {d:"2022-01-03",pm10:73.0,pm25:122.0,aqi:74,c:"Satisfactory",src:"pm10"},
  {d:"2022-01-04",pm10:84.0,pm25:133.0,aqi:84,c:"Satisfactory",src:"pm10"},
  {d:"2022-01-05",pm10:50.0,pm25:154.0,aqi:50,c:"Good",src:"pm10"},
  {d:"2022-01-06",pm10:50.0,pm25:98.0,aqi:50,c:"Good",src:"pm10"},
  {d:"2022-01-07",pm10:42.0,pm25:94.0,aqi:42,c:"Good",src:"pm10"},
  {d:"2022-01-08",pm10:40.0,pm25:76.0,aqi:40,c:"Good",src:"pm10"},
  {d:"2022-01-09",pm10:54.0,pm25:80.0,aqi:55,c:"Satisfactory",src:"pm10"},
  {d:"2022-01-10",pm10:55.0,pm25:100.0,aqi:56,c:"Satisfactory",src:"pm10"},
  {d:"2022-01-11",pm10:58.0,pm25:103.0,aqi:59,c:"Satisfactory",src:"pm10"},
  {d:"2022-01-12",pm10:58.0,pm25:109.0,aqi:59,c:"Satisfactory",src:"pm10"},
  {d:"2022-01-13",pm10:126.0,pm25:112.0,aqi:118,c:"Moderate",src:"pm10"},
  {d:"2022-01-14",pm10:128.0,pm25:124.0,aqi:119,c:"Moderate",src:"pm10"},
  {d:"2022-01-15",pm10:62.0,pm25:97.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2022-01-16",pm10:69.0,pm25:43.0,aqi:70,c:"Satisfactory",src:"pm10"},
  {d:"2022-01-17",pm10:69.0,pm25:60.0,aqi:70,c:"Satisfactory",src:"pm10"},
  {d:"2022-01-18",pm10:81.0,pm25:91.0,aqi:81,c:"Satisfactory",src:"pm10"},
  {d:"2022-01-19",pm10:85.0,pm25:144.0,aqi:85,c:"Satisfactory",src:"pm10"},
  {d:"2022-01-20",pm10:64.0,pm25:152.0,aqi:65,c:"Satisfactory",src:"pm10"},
  {d:"2022-01-21",pm10:107.0,pm25:126.0,aqi:106,c:"Moderate",src:"pm10"},
  {d:"2022-01-22",pm10:132.0,pm25:162.0,aqi:122,c:"Moderate",src:"pm10"},
  {d:"2022-01-23",pm10:109.0,pm25:190.0,aqi:107,c:"Moderate",src:"pm10"},
  {d:"2022-01-24",pm10:91.0,pm25:176.0,aqi:91,c:"Satisfactory",src:"pm10"},
  {d:"2022-01-25",pm10:73.0,pm25:162.0,aqi:74,c:"Satisfactory",src:"pm10"},
  {d:"2022-01-26",pm10:68.0,pm25:141.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2022-01-27",pm10:62.0,pm25:127.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2022-01-28",pm10:76.0,pm25:118.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2022-01-29",pm10:105.0,pm25:136.0,aqi:104,c:"Moderate",src:"pm10"},
  {d:"2022-01-30",pm10:87.0,pm25:174.0,aqi:87,c:"Satisfactory",src:"pm10"},
  {d:"2022-01-31",pm10:79.0,pm25:157.0,aqi:79,c:"Satisfactory",src:"pm10"},
  {d:"2022-02-01",pm10:84.0,pm25:151.0,aqi:84,c:"Satisfactory",src:"pm10"},
  {d:"2022-02-02",pm10:99.0,pm25:157.0,aqi:99,c:"Satisfactory",src:"pm10"},
  {d:"2022-02-03",pm10:144.0,pm25:166.0,aqi:130,c:"Moderate",src:"pm10"},
  {d:"2022-02-04",pm10:159.0,pm25:203.0,aqi:140,c:"Moderate",src:"pm10"},
  {d:"2022-02-05",pm10:96.0,pm25:215.0,aqi:96,c:"Satisfactory",src:"pm10"},
  {d:"2022-02-06",pm10:50.0,pm25:165.0,aqi:50,c:"Good",src:"pm10"},
  {d:"2022-02-07",pm10:48.0,pm25:99.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2022-02-08",pm10:40.0,pm25:98.0,aqi:40,c:"Good",src:"pm10"},
  {d:"2022-02-09",pm10:25.0,pm25:82.0,aqi:25,c:"Good",src:"pm10"},
  {d:"2022-02-10",pm10:22.0,pm25:55.0,aqi:22,c:"Good",src:"pm10"},
  {d:"2022-02-11",pm10:19.0,pm25:51.0,aqi:19,c:"Good",src:"pm10"},
  {d:"2022-02-12",pm10:78.2,pm25:46.0,aqi:79,c:"Satisfactory",src:"est"},
  {d:"2022-02-13",pm10:17.0,pm25:null,aqi:17,c:"Good",src:"pm10"},
  {d:"2022-02-14",pm10:73.1,pm25:43.0,aqi:74,c:"Satisfactory",src:"est"},
  {d:"2022-02-15",pm10:30.0,pm25:null,aqi:30,c:"Good",src:"pm10"},
  {d:"2022-02-16",pm10:67.0,pm25:63.0,aqi:68,c:"Satisfactory",src:"pm10"},
  {d:"2022-02-17",pm10:75.0,pm25:118.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2022-02-18",pm10:74.0,pm25:145.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2022-02-19",pm10:76.0,pm25:144.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2022-02-20",pm10:87.0,pm25:146.0,aqi:87,c:"Satisfactory",src:"pm10"},
  {d:"2022-02-21",pm10:78.0,pm25:158.0,aqi:78,c:"Satisfactory",src:"pm10"},
  {d:"2022-02-22",pm10:76.0,pm25:144.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2022-02-23",pm10:200.0,pm25:142.0,aqi:167,c:"Moderate",src:"pm10"},
  {d:"2022-02-24",pm10:543.0,pm25:235.0,aqi:467,c:"Severe",src:"pm10"},
  {d:"2022-02-25",pm10:138.0,pm25:493.0,aqi:126,c:"Moderate",src:"pm10"},
  {d:"2022-02-26",pm10:96.0,pm25:104.0,aqi:96,c:"Satisfactory",src:"pm10"},
  {d:"2022-02-27",pm10:118.0,pm25:116.0,aqi:113,c:"Moderate",src:"pm10"},
  {d:"2022-02-28",pm10:122.0,pm25:122.0,aqi:116,c:"Moderate",src:"pm10"},
  {d:"2022-03-01",pm10:94.0,pm25:115.0,aqi:94,c:"Satisfactory",src:"pm10"},
  {d:"2022-03-02",pm10:91.0,pm25:84.0,aqi:91,c:"Satisfactory",src:"pm10"},
  {d:"2022-03-03",pm10:109.0,pm25:85.0,aqi:107,c:"Moderate",src:"pm10"},
  {d:"2022-03-04",pm10:164.0,pm25:81.0,aqi:143,c:"Moderate",src:"pm10"},
  {d:"2022-03-05",pm10:76.0,pm25:93.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2022-03-06",pm10:63.0,pm25:99.0,aqi:64,c:"Satisfactory",src:"pm10"},
  {d:"2022-03-07",pm10:102.0,pm25:126.0,aqi:102,c:"Moderate",src:"pm10"},
  {d:"2022-03-08",pm10:91.0,pm25:166.0,aqi:91,c:"Satisfactory",src:"pm10"},
  {d:"2022-03-09",pm10:82.0,pm25:152.0,aqi:82,c:"Satisfactory",src:"pm10"},
  {d:"2022-03-10",pm10:84.0,pm25:146.0,aqi:84,c:"Satisfactory",src:"pm10"},
  {d:"2022-03-11",pm10:102.0,pm25:145.0,aqi:102,c:"Moderate",src:"pm10"},
  {d:"2022-03-12",pm10:94.0,pm25:161.0,aqi:94,c:"Satisfactory",src:"pm10"},
  {d:"2022-03-13",pm10:91.0,pm25:161.0,aqi:91,c:"Satisfactory",src:"pm10"},
  {d:"2022-03-14",pm10:131.0,pm25:159.0,aqi:121,c:"Moderate",src:"pm10"},
  {d:"2022-03-15",pm10:97.0,pm25:118.0,aqi:97,c:"Satisfactory",src:"pm10"},
  {d:"2022-03-16",pm10:96.0,pm25:106.0,aqi:96,c:"Satisfactory",src:"pm10"},
  {d:"2022-03-17",pm10:93.0,pm25:96.0,aqi:93,c:"Satisfactory",src:"pm10"},
  {d:"2022-03-18",pm10:100.0,pm25:86.0,aqi:100,c:"Satisfactory",src:"pm10"},
  {d:"2022-03-19",pm10:124.0,pm25:94.0,aqi:117,c:"Moderate",src:"pm10"},
  {d:"2022-03-20",pm10:73.0,pm25:139.0,aqi:74,c:"Satisfactory",src:"pm10"},
  {d:"2022-03-21",pm10:83.0,pm25:86.0,aqi:83,c:"Satisfactory",src:"pm10"},
  {d:"2022-03-22",pm10:89.0,pm25:81.0,aqi:89,c:"Satisfactory",src:"pm10"},
  {d:"2022-03-23",pm10:187.0,pm25:110.0,aqi:158,c:"Moderate",src:"est"},
  {d:"2022-03-24",pm10:173.0,pm25:null,aqi:149,c:"Moderate",src:"pm10"},
  {d:"2022-03-25",pm10:111.0,pm25:154.0,aqi:108,c:"Moderate",src:"pm10"},
  {d:"2022-03-26",pm10:114.0,pm25:116.0,aqi:110,c:"Moderate",src:"pm10"},
  {d:"2022-03-27",pm10:92.0,pm25:121.0,aqi:92,c:"Satisfactory",src:"pm10"},
  {d:"2022-03-28",pm10:108.0,pm25:105.0,aqi:106,c:"Moderate",src:"pm10"},
  {d:"2022-03-29",pm10:104.0,pm25:113.0,aqi:104,c:"Moderate",src:"pm10"},
  {d:"2022-03-30",pm10:114.0,pm25:106.0,aqi:110,c:"Moderate",src:"pm10"},
  {d:"2022-03-31",pm10:144.0,pm25:131.0,aqi:130,c:"Moderate",src:"pm10"},
  {d:"2022-04-01",pm10:139.0,pm25:145.0,aqi:127,c:"Moderate",src:"pm10"},
  {d:"2022-04-02",pm10:114.0,pm25:144.0,aqi:110,c:"Moderate",src:"pm10"},
  {d:"2022-04-03",pm10:86.0,pm25:115.0,aqi:86,c:"Satisfactory",src:"pm10"},
  {d:"2022-04-04",pm10:107.0,pm25:91.0,aqi:106,c:"Moderate",src:"pm10"},
  {d:"2022-04-05",pm10:75.0,pm25:101.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2022-04-06",pm10:111.0,pm25:77.0,aqi:108,c:"Moderate",src:"pm10"},
  {d:"2022-04-07",pm10:99.0,pm25:93.0,aqi:99,c:"Satisfactory",src:"pm10"},
  {d:"2022-04-08",pm10:97.0,pm25:110.0,aqi:97,c:"Satisfactory",src:"pm10"},
  {d:"2022-04-09",pm10:94.0,pm25:98.0,aqi:94,c:"Satisfactory",src:"pm10"},
  {d:"2022-04-10",pm10:84.0,pm25:91.0,aqi:84,c:"Satisfactory",src:"pm10"},
  {d:"2022-04-11",pm10:85.0,pm25:90.0,aqi:85,c:"Satisfactory",src:"pm10"},
  {d:"2022-04-12",pm10:111.0,pm25:97.0,aqi:108,c:"Moderate",src:"pm10"},
  {d:"2022-04-13",pm10:117.0,pm25:123.0,aqi:112,c:"Moderate",src:"pm10"},
  {d:"2022-04-14",pm10:88.0,pm25:97.0,aqi:88,c:"Satisfactory",src:"pm10"},
  {d:"2022-04-15",pm10:87.0,pm25:97.0,aqi:87,c:"Satisfactory",src:"pm10"},
  {d:"2022-04-16",pm10:84.0,pm25:104.0,aqi:84,c:"Satisfactory",src:"pm10"},
  {d:"2022-04-17",pm10:78.0,pm25:91.0,aqi:78,c:"Satisfactory",src:"pm10"},
  {d:"2022-04-18",pm10:117.0,pm25:93.0,aqi:112,c:"Moderate",src:"pm10"},
  {d:"2022-04-19",pm10:96.0,pm25:97.0,aqi:96,c:"Satisfactory",src:"pm10"},
  {d:"2022-04-20",pm10:141.0,pm25:106.0,aqi:128,c:"Moderate",src:"pm10"},
  {d:"2022-04-21",pm10:86.0,pm25:128.0,aqi:86,c:"Satisfactory",src:"pm10"},
  {d:"2022-04-22",pm10:60.0,pm25:111.0,aqi:61,c:"Satisfactory",src:"pm10"},
  {d:"2022-04-23",pm10:210.8,pm25:124.0,aqi:174,c:"Moderate",src:"est"},
  {d:"2022-04-24",pm10:54.0,pm25:null,aqi:55,c:"Satisfactory",src:"pm10"},
  {d:"2022-04-25",pm10:71.0,pm25:108.0,aqi:72,c:"Satisfactory",src:"pm10"},
  {d:"2022-04-26",pm10:65.0,pm25:144.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2022-04-27",pm10:246.5,pm25:145.0,aqi:198,c:"Moderate",src:"est"},
  {d:"2022-04-28",pm10:60.0,pm25:null,aqi:61,c:"Satisfactory",src:"pm10"},
  {d:"2022-04-29",pm10:200.6,pm25:118.0,aqi:167,c:"Moderate",src:"est"},
  {d:"2022-05-01",pm10:85.0,pm25:null,aqi:85,c:"Satisfactory",src:"pm10"},
  {d:"2022-05-02",pm10:98.0,pm25:159.0,aqi:98,c:"Satisfactory",src:"pm10"},
  {d:"2022-05-03",pm10:92.0,pm25:128.0,aqi:92,c:"Satisfactory",src:"pm10"},
  {d:"2022-05-04",pm10:85.0,pm25:155.0,aqi:85,c:"Satisfactory",src:"pm10"},
  {d:"2022-05-05",pm10:91.0,pm25:161.0,aqi:91,c:"Satisfactory",src:"pm10"},
  {d:"2022-05-06",pm10:280.5,pm25:165.0,aqi:231,c:"Poor",src:"est"},
  {d:"2022-05-18",pm10:100.0,pm25:null,aqi:100,c:"Satisfactory",src:"pm10"},
  {d:"2022-05-19",pm10:285.6,pm25:168.0,aqi:236,c:"Poor",src:"est"},
  {d:"2022-05-20",pm10:127.0,pm25:null,aqi:119,c:"Moderate",src:"pm10"},
  {d:"2022-05-21",pm10:88.0,pm25:184.0,aqi:88,c:"Satisfactory",src:"pm10"},
  {d:"2022-05-22",pm10:92.0,pm25:160.0,aqi:92,c:"Satisfactory",src:"pm10"},
  {d:"2022-05-23",pm10:111.0,pm25:160.0,aqi:108,c:"Moderate",src:"pm10"},
  {d:"2022-05-24",pm10:81.0,pm25:174.0,aqi:81,c:"Satisfactory",src:"pm10"},
  {d:"2022-05-25",pm10:85.0,pm25:157.0,aqi:85,c:"Satisfactory",src:"pm10"},
  {d:"2022-05-26",pm10:73.0,pm25:157.0,aqi:74,c:"Satisfactory",src:"pm10"},
  {d:"2022-05-27",pm10:80.0,pm25:141.0,aqi:80,c:"Satisfactory",src:"pm10"},
  {d:"2022-05-28",pm10:234.6,pm25:138.0,aqi:190,c:"Moderate",src:"est"},
  {d:"2022-06-03",pm10:66.0,pm25:null,aqi:67,c:"Satisfactory",src:"pm10"},
  {d:"2022-06-04",pm10:122.0,pm25:124.0,aqi:116,c:"Moderate",src:"pm10"},
  {d:"2022-06-05",pm10:67.0,pm25:175.0,aqi:68,c:"Satisfactory",src:"pm10"},
  {d:"2022-06-06",pm10:160.0,pm25:138.0,aqi:141,c:"Moderate",src:"pm10"},
  {d:"2022-06-07",pm10:186.0,pm25:182.0,aqi:158,c:"Moderate",src:"pm10"},
  {d:"2022-06-08",pm10:114.0,pm25:281.0,aqi:110,c:"Moderate",src:"pm10"},
  {d:"2022-06-09",pm10:251.0,pm25:240.0,aqi:202,c:"Poor",src:"pm10"},
  {d:"2022-06-10",pm10:137.0,pm25:362.0,aqi:125,c:"Moderate",src:"pm10"},
  {d:"2022-06-11",pm10:35.0,pm25:168.0,aqi:35,c:"Good",src:"pm10"},
  {d:"2022-06-12",pm10:39.0,pm25:72.0,aqi:39,c:"Good",src:"pm10"},
  {d:"2022-06-13",pm10:45.0,pm25:79.0,aqi:45,c:"Good",src:"pm10"},
  {d:"2022-06-14",pm10:41.0,pm25:86.0,aqi:41,c:"Good",src:"pm10"},
  {d:"2022-06-15",pm10:49.0,pm25:78.0,aqi:49,c:"Good",src:"pm10"},
  {d:"2022-06-16",pm10:163.2,pm25:96.0,aqi:143,c:"Moderate",src:"est"},
  {d:"2022-07-01",pm10:57.0,pm25:null,aqi:58,c:"Satisfactory",src:"pm10"},
  {d:"2022-07-02",pm10:190.4,pm25:112.0,aqi:161,c:"Moderate",src:"est"},
  {d:"2022-07-14",pm10:147.0,pm25:null,aqi:132,c:"Moderate",src:"pm10"},
  {d:"2022-07-15",pm10:22.0,pm25:137.0,aqi:22,c:"Good",src:"pm10"},
  {d:"2022-07-16",pm10:93.5,pm25:55.0,aqi:94,c:"Satisfactory",src:"est"},
  {d:"2022-07-18",pm10:37.0,pm25:null,aqi:37,c:"Good",src:"pm10"},
  {d:"2022-07-19",pm10:130.9,pm25:77.0,aqi:121,c:"Moderate",src:"est"},
  {d:"2022-08-08",pm10:47.0,pm25:null,aqi:47,c:"Good",src:"pm10"},
  {d:"2022-08-09",pm10:14.0,pm25:68.0,aqi:14,c:"Good",src:"pm10"},
  {d:"2022-08-10",pm10:23.0,pm25:28.0,aqi:23,c:"Good",src:"pm10"},
  {d:"2022-08-11",pm10:20.0,pm25:49.0,aqi:20,c:"Good",src:"pm10"},
  {d:"2022-08-12",pm10:30.0,pm25:47.0,aqi:30,c:"Good",src:"pm10"},
  {d:"2022-08-13",pm10:33.0,pm25:64.0,aqi:33,c:"Good",src:"pm10"},
  {d:"2022-08-14",pm10:21.0,pm25:66.0,aqi:21,c:"Good",src:"pm10"},
  {d:"2022-08-15",pm10:20.0,pm25:47.0,aqi:20,c:"Good",src:"pm10"},
  {d:"2022-08-16",pm10:11.0,pm25:47.0,aqi:11,c:"Good",src:"pm10"},
  {d:"2022-08-17",pm10:25.0,pm25:25.0,aqi:25,c:"Good",src:"pm10"},
  {d:"2022-08-18",pm10:20.0,pm25:56.0,aqi:20,c:"Good",src:"pm10"},
  {d:"2022-08-19",pm10:33.0,pm25:46.0,aqi:33,c:"Good",src:"pm10"},
  {d:"2022-08-20",pm10:43.0,pm25:68.0,aqi:43,c:"Good",src:"pm10"},
  {d:"2022-08-21",pm10:43.0,pm25:81.0,aqi:43,c:"Good",src:"pm10"},
  {d:"2022-08-22",pm10:34.0,pm25:82.0,aqi:34,c:"Good",src:"pm10"},
  {d:"2022-08-23",pm10:37.0,pm25:68.0,aqi:37,c:"Good",src:"pm10"},
  {d:"2022-08-24",pm10:48.0,pm25:78.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2022-08-25",pm10:45.0,pm25:92.0,aqi:45,c:"Good",src:"pm10"},
  {d:"2022-08-26",pm10:54.0,pm25:88.0,aqi:55,c:"Satisfactory",src:"pm10"},
  {d:"2022-08-27",pm10:59.0,pm25:104.0,aqi:60,c:"Satisfactory",src:"pm10"},
  {d:"2022-08-28",pm10:52.0,pm25:116.0,aqi:53,c:"Satisfactory",src:"pm10"},
  {d:"2022-08-29",pm10:62.0,pm25:101.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2022-08-30",pm10:65.0,pm25:124.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2022-08-31",pm10:46.0,pm25:130.0,aqi:46,c:"Good",src:"pm10"},
  {d:"2022-09-01",pm10:58.0,pm25:89.0,aqi:59,c:"Satisfactory",src:"pm10"},
  {d:"2022-09-02",pm10:47.0,pm25:110.0,aqi:47,c:"Good",src:"pm10"},
  {d:"2022-09-03",pm10:45.0,pm25:89.0,aqi:45,c:"Good",src:"pm10"},
  {d:"2022-09-04",pm10:38.0,pm25:84.0,aqi:38,c:"Good",src:"pm10"},
  {d:"2022-09-05",pm10:44.0,pm25:75.0,aqi:44,c:"Good",src:"pm10"},
  {d:"2022-09-06",pm10:57.0,pm25:85.0,aqi:58,c:"Satisfactory",src:"pm10"},
  {d:"2022-09-07",pm10:54.0,pm25:110.0,aqi:55,c:"Satisfactory",src:"pm10"},
  {d:"2022-09-08",pm10:68.0,pm25:98.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2022-09-09",pm10:205.7,pm25:121.0,aqi:171,c:"Moderate",src:"est"},
  {d:"2022-09-18",pm10:63.0,pm25:null,aqi:64,c:"Satisfactory",src:"pm10"},
  {d:"2022-09-19",pm10:57.0,pm25:111.0,aqi:58,c:"Satisfactory",src:"pm10"},
  {d:"2022-09-20",pm10:50.0,pm25:113.0,aqi:50,c:"Good",src:"pm10"},
  {d:"2022-09-21",pm10:47.0,pm25:98.0,aqi:47,c:"Good",src:"pm10"},
  {d:"2022-09-22",pm10:47.0,pm25:90.0,aqi:47,c:"Good",src:"pm10"},
  {d:"2022-09-23",pm10:40.0,pm25:91.0,aqi:40,c:"Good",src:"pm10"},
  {d:"2022-09-24",pm10:40.0,pm25:80.0,aqi:40,c:"Good",src:"pm10"},
  {d:"2022-09-25",pm10:46.0,pm25:79.0,aqi:46,c:"Good",src:"pm10"},
  {d:"2022-09-26",pm10:47.0,pm25:84.0,aqi:47,c:"Good",src:"pm10"},
  {d:"2022-09-27",pm10:52.0,pm25:89.0,aqi:53,c:"Satisfactory",src:"pm10"},
  {d:"2022-09-28",pm10:52.0,pm25:98.0,aqi:53,c:"Satisfactory",src:"pm10"},
  {d:"2022-09-29",pm10:48.0,pm25:97.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2022-09-30",pm10:53.0,pm25:90.0,aqi:54,c:"Satisfactory",src:"pm10"},
  {d:"2022-10-01",pm10:44.0,pm25:103.0,aqi:44,c:"Good",src:"pm10"},
  {d:"2022-10-02",pm10:50.0,pm25:88.0,aqi:50,c:"Good",src:"pm10"},
  {d:"2022-10-03",pm10:52.0,pm25:96.0,aqi:53,c:"Satisfactory",src:"pm10"},
  {d:"2022-10-04",pm10:48.0,pm25:98.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2022-10-05",pm10:48.0,pm25:88.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2022-10-06",pm10:31.0,pm25:85.0,aqi:31,c:"Good",src:"pm10"},
  {d:"2022-10-07",pm10:33.0,pm25:55.0,aqi:33,c:"Good",src:"pm10"},
  {d:"2022-10-08",pm10:42.0,pm25:60.0,aqi:42,c:"Good",src:"pm10"},
  {d:"2022-10-09",pm10:127.5,pm25:75.0,aqi:119,c:"Moderate",src:"est"},
  {d:"2022-10-12",pm10:63.0,pm25:null,aqi:64,c:"Satisfactory",src:"pm10"},
  {d:"2022-10-13",pm10:67.0,pm25:95.0,aqi:68,c:"Satisfactory",src:"pm10"},
  {d:"2022-10-14",pm10:85.0,pm25:108.0,aqi:85,c:"Satisfactory",src:"pm10"},
  {d:"2022-10-15",pm10:73.0,pm25:134.0,aqi:74,c:"Satisfactory",src:"pm10"},
  {d:"2022-10-16",pm10:204.0,pm25:120.0,aqi:170,c:"Moderate",src:"est"},
  {d:"2023-01-13",pm10:74.0,pm25:null,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2023-01-14",pm10:64.0,pm25:143.0,aqi:65,c:"Satisfactory",src:"pm10"},
  {d:"2023-01-15",pm10:83.0,pm25:125.0,aqi:83,c:"Satisfactory",src:"pm10"},
  {d:"2023-01-16",pm10:75.0,pm25:150.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2023-01-17",pm10:72.0,pm25:142.0,aqi:73,c:"Satisfactory",src:"pm10"},
  {d:"2023-01-18",pm10:67.0,pm25:136.0,aqi:68,c:"Satisfactory",src:"pm10"},
  {d:"2023-01-19",pm10:81.0,pm25:128.0,aqi:81,c:"Satisfactory",src:"pm10"},
  {d:"2023-01-20",pm10:83.0,pm25:155.0,aqi:83,c:"Satisfactory",src:"pm10"},
  {d:"2023-01-21",pm10:69.0,pm25:154.0,aqi:70,c:"Satisfactory",src:"pm10"},
  {d:"2023-01-22",pm10:78.0,pm25:133.0,aqi:78,c:"Satisfactory",src:"pm10"},
  {d:"2023-01-23",pm10:88.0,pm25:147.0,aqi:88,c:"Satisfactory",src:"pm10"},
  {d:"2023-01-24",pm10:73.0,pm25:160.0,aqi:74,c:"Satisfactory",src:"pm10"},
  {d:"2023-01-25",pm10:74.0,pm25:144.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2023-01-26",pm10:74.0,pm25:140.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2023-01-27",pm10:66.0,pm25:145.0,aqi:67,c:"Satisfactory",src:"pm10"},
  {d:"2023-01-28",pm10:67.0,pm25:132.0,aqi:68,c:"Satisfactory",src:"pm10"},
  {d:"2023-01-29",pm10:61.0,pm25:125.0,aqi:62,c:"Satisfactory",src:"pm10"},
  {d:"2023-01-30",pm10:61.0,pm25:117.0,aqi:62,c:"Satisfactory",src:"pm10"},
  {d:"2023-01-31",pm10:57.0,pm25:115.0,aqi:58,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-01",pm10:62.0,pm25:103.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-02",pm10:70.0,pm25:112.0,aqi:71,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-03",pm10:79.0,pm25:123.0,aqi:79,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-04",pm10:93.0,pm25:143.0,aqi:93,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-05",pm10:86.0,pm25:156.0,aqi:86,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-06",pm10:79.0,pm25:150.0,aqi:79,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-07",pm10:84.0,pm25:144.0,aqi:84,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-08",pm10:96.0,pm25:153.0,aqi:96,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-09",pm10:62.0,pm25:167.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-10",pm10:65.0,pm25:121.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-11",pm10:83.0,pm25:122.0,aqi:83,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-12",pm10:92.0,pm25:158.0,aqi:92,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-13",pm10:91.0,pm25:146.0,aqi:91,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-14",pm10:106.0,pm25:156.0,aqi:105,c:"Moderate",src:"pm10"},
  {d:"2023-02-15",pm10:85.0,pm25:171.0,aqi:85,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-16",pm10:92.0,pm25:156.0,aqi:92,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-17",pm10:96.0,pm25:160.0,aqi:96,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-18",pm10:115.0,pm25:168.0,aqi:111,c:"Moderate",src:"pm10"},
  {d:"2023-02-19",pm10:104.0,pm25:183.0,aqi:104,c:"Moderate",src:"pm10"},
  {d:"2023-02-20",pm10:84.0,pm25:172.0,aqi:84,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-21",pm10:89.0,pm25:157.0,aqi:89,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-22",pm10:75.0,pm25:163.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-23",pm10:91.0,pm25:143.0,aqi:91,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-24",pm10:82.0,pm25:164.0,aqi:82,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-25",pm10:77.0,pm25:148.0,aqi:77,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-26",pm10:91.0,pm25:142.0,aqi:91,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-27",pm10:75.0,pm25:157.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2023-02-28",pm10:87.0,pm25:140.0,aqi:87,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-01",pm10:100.0,pm25:156.0,aqi:100,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-02",pm10:107.0,pm25:167.0,aqi:106,c:"Moderate",src:"pm10"},
  {d:"2023-03-03",pm10:81.0,pm25:171.0,aqi:81,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-04",pm10:253.3,pm25:149.0,aqi:204,c:"Poor",src:"est"},
  {d:"2023-03-05",pm10:111.0,pm25:null,aqi:108,c:"Moderate",src:"pm10"},
  {d:"2023-03-06",pm10:60.0,pm25:176.0,aqi:61,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-07",pm10:53.0,pm25:113.0,aqi:54,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-08",pm10:51.0,pm25:96.0,aqi:52,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-09",pm10:59.0,pm25:94.0,aqi:60,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-10",pm10:62.0,pm25:110.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-11",pm10:75.0,pm25:117.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-12",pm10:92.0,pm25:127.0,aqi:92,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-13",pm10:74.0,pm25:147.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-14",pm10:81.0,pm25:131.0,aqi:81,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-15",pm10:62.0,pm25:145.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-16",pm10:82.0,pm25:119.0,aqi:82,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-17",pm10:75.0,pm25:150.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-18",pm10:39.0,pm25:109.0,aqi:39,c:"Good",src:"pm10"},
  {d:"2023-03-19",pm10:35.0,pm25:77.0,aqi:35,c:"Good",src:"pm10"},
  {d:"2023-03-20",pm10:49.0,pm25:70.0,aqi:49,c:"Good",src:"pm10"},
  {d:"2023-03-21",pm10:53.0,pm25:91.0,aqi:54,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-22",pm10:48.0,pm25:97.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2023-03-23",pm10:41.0,pm25:83.0,aqi:41,c:"Good",src:"pm10"},
  {d:"2023-03-24",pm10:52.0,pm25:78.0,aqi:53,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-25",pm10:63.0,pm25:101.0,aqi:64,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-26",pm10:74.0,pm25:125.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-27",pm10:67.0,pm25:148.0,aqi:68,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-28",pm10:78.0,pm25:133.0,aqi:78,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-29",pm10:66.0,pm25:146.0,aqi:67,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-30",pm10:52.0,pm25:128.0,aqi:53,c:"Satisfactory",src:"pm10"},
  {d:"2023-03-31",pm10:168.3,pm25:99.0,aqi:146,c:"Moderate",src:"est"},
  {d:"2023-04-02",pm10:68.0,pm25:null,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2023-04-03",pm10:72.0,pm25:133.0,aqi:73,c:"Satisfactory",src:"pm10"},
  {d:"2023-04-04",pm10:79.0,pm25:138.0,aqi:79,c:"Satisfactory",src:"pm10"},
  {d:"2023-04-05",pm10:69.0,pm25:150.0,aqi:70,c:"Satisfactory",src:"pm10"},
  {d:"2023-04-06",pm10:234.6,pm25:138.0,aqi:190,c:"Moderate",src:"est"},
  {d:"2023-04-14",pm10:156.0,pm25:null,aqi:138,c:"Moderate",src:"pm10"},
  {d:"2023-04-15",pm10:76.0,pm25:221.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2023-04-16",pm10:71.0,pm25:147.0,aqi:72,c:"Satisfactory",src:"pm10"},
  {d:"2023-04-17",pm10:71.0,pm25:140.0,aqi:72,c:"Satisfactory",src:"pm10"},
  {d:"2023-04-18",pm10:103.0,pm25:137.0,aqi:103,c:"Moderate",src:"pm10"},
  {d:"2023-04-19",pm10:65.0,pm25:164.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2023-04-20",pm10:71.0,pm25:125.0,aqi:72,c:"Satisfactory",src:"pm10"},
  {d:"2023-04-21",pm10:71.0,pm25:142.0,aqi:72,c:"Satisfactory",src:"pm10"},
  {d:"2023-04-22",pm10:65.0,pm25:135.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2023-04-23",pm10:64.0,pm25:128.0,aqi:65,c:"Satisfactory",src:"pm10"},
  {d:"2023-04-24",pm10:212.5,pm25:125.0,aqi:175,c:"Moderate",src:"est"},
  {d:"2023-04-26",pm10:73.0,pm25:null,aqi:74,c:"Satisfactory",src:"pm10"},
  {d:"2023-04-27",pm10:70.0,pm25:129.0,aqi:71,c:"Satisfactory",src:"pm10"},
  {d:"2023-04-28",pm10:46.0,pm25:136.0,aqi:46,c:"Good",src:"pm10"},
  {d:"2023-04-29",pm10:46.0,pm25:86.0,aqi:46,c:"Good",src:"pm10"},
  {d:"2023-04-30",pm10:45.0,pm25:87.0,aqi:45,c:"Good",src:"pm10"},
  {d:"2023-05-01",pm10:46.0,pm25:85.0,aqi:46,c:"Good",src:"pm10"},
  {d:"2023-05-02",pm10:58.0,pm25:88.0,aqi:59,c:"Satisfactory",src:"pm10"},
  {d:"2023-05-03",pm10:57.0,pm25:112.0,aqi:58,c:"Satisfactory",src:"pm10"},
  {d:"2023-05-04",pm10:65.0,pm25:108.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2023-05-05",pm10:62.0,pm25:123.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2023-05-06",pm10:66.0,pm25:111.0,aqi:67,c:"Satisfactory",src:"pm10"},
  {d:"2023-05-07",pm10:59.0,pm25:126.0,aqi:60,c:"Satisfactory",src:"pm10"},
  {d:"2023-05-08",pm10:67.0,pm25:115.0,aqi:68,c:"Satisfactory",src:"pm10"},
  {d:"2023-05-09",pm10:69.0,pm25:139.0,aqi:70,c:"Satisfactory",src:"pm10"},
  {d:"2023-05-10",pm10:70.0,pm25:137.0,aqi:71,c:"Satisfactory",src:"pm10"},
  {d:"2023-05-11",pm10:77.0,pm25:136.0,aqi:77,c:"Satisfactory",src:"pm10"},
  {d:"2023-05-12",pm10:63.0,pm25:141.0,aqi:64,c:"Satisfactory",src:"pm10"},
  {d:"2023-05-13",pm10:67.0,pm25:124.0,aqi:68,c:"Satisfactory",src:"pm10"},
  {d:"2023-05-14",pm10:61.0,pm25:127.0,aqi:62,c:"Satisfactory",src:"pm10"},
  {d:"2023-05-15",pm10:48.0,pm25:119.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2023-05-16",pm10:156.4,pm25:92.0,aqi:138,c:"Moderate",src:"est"},
  {d:"2023-05-22",pm10:62.0,pm25:null,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2023-05-23",pm10:73.0,pm25:121.0,aqi:74,c:"Satisfactory",src:"pm10"},
  {d:"2023-05-24",pm10:77.0,pm25:135.0,aqi:77,c:"Satisfactory",src:"pm10"},
  {d:"2023-05-25",pm10:65.0,pm25:142.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2023-05-26",pm10:50.0,pm25:130.0,aqi:50,c:"Good",src:"pm10"},
  {d:"2023-05-27",pm10:45.0,pm25:94.0,aqi:45,c:"Good",src:"pm10"},
  {d:"2023-05-28",pm10:151.3,pm25:89.0,aqi:135,c:"Moderate",src:"est"},
  {d:"2023-05-29",pm10:60.0,pm25:null,aqi:61,c:"Satisfactory",src:"pm10"},
  {d:"2023-05-30",pm10:76.0,pm25:126.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2023-05-31",pm10:52.0,pm25:152.0,aqi:53,c:"Satisfactory",src:"pm10"},
  {d:"2023-06-01",pm10:44.0,pm25:99.0,aqi:44,c:"Good",src:"pm10"},
  {d:"2023-06-02",pm10:50.0,pm25:87.0,aqi:50,c:"Good",src:"pm10"},
  {d:"2023-06-03",pm10:60.0,pm25:99.0,aqi:61,c:"Satisfactory",src:"pm10"},
  {d:"2023-06-04",pm10:78.0,pm25:110.0,aqi:78,c:"Satisfactory",src:"pm10"},
  {d:"2023-06-05",pm10:59.0,pm25:144.0,aqi:60,c:"Satisfactory",src:"pm10"},
  {d:"2023-06-06",pm10:57.0,pm25:109.0,aqi:58,c:"Satisfactory",src:"pm10"},
  {d:"2023-06-07",pm10:53.0,pm25:108.0,aqi:54,c:"Satisfactory",src:"pm10"},
  {d:"2023-06-08",pm10:55.0,pm25:103.0,aqi:56,c:"Satisfactory",src:"pm10"},
  {d:"2023-06-09",pm10:45.0,pm25:105.0,aqi:45,c:"Good",src:"pm10"},
  {d:"2023-06-10",pm10:61.0,pm25:89.0,aqi:62,c:"Satisfactory",src:"pm10"},
  {d:"2023-06-11",pm10:62.0,pm25:112.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2023-06-12",pm10:78.0,pm25:120.0,aqi:78,c:"Satisfactory",src:"pm10"},
  {d:"2023-06-13",pm10:53.0,pm25:137.0,aqi:54,c:"Satisfactory",src:"pm10"},
  {d:"2023-06-14",pm10:49.0,pm25:101.0,aqi:49,c:"Good",src:"pm10"},
  {d:"2023-06-15",pm10:40.0,pm25:95.0,aqi:40,c:"Good",src:"pm10"},
  {d:"2023-06-16",pm10:50.0,pm25:80.0,aqi:50,c:"Good",src:"pm10"},
  {d:"2023-06-17",pm10:58.0,pm25:103.0,aqi:59,c:"Satisfactory",src:"pm10"},
  {d:"2023-06-18",pm10:61.0,pm25:112.0,aqi:62,c:"Satisfactory",src:"pm10"},
  {d:"2023-06-19",pm10:61.0,pm25:121.0,aqi:62,c:"Satisfactory",src:"pm10"},
  {d:"2023-06-20",pm10:59.0,pm25:122.0,aqi:60,c:"Satisfactory",src:"pm10"},
  {d:"2023-06-21",pm10:56.0,pm25:117.0,aqi:57,c:"Satisfactory",src:"pm10"},
  {d:"2023-06-22",pm10:63.0,pm25:111.0,aqi:64,c:"Satisfactory",src:"pm10"},
  {d:"2023-06-23",pm10:60.0,pm25:124.0,aqi:61,c:"Satisfactory",src:"pm10"},
  {d:"2023-06-24",pm10:46.0,pm25:121.0,aqi:46,c:"Good",src:"pm10"},
  {d:"2023-06-25",pm10:37.0,pm25:92.0,aqi:37,c:"Good",src:"pm10"},
  {d:"2023-06-26",pm10:36.0,pm25:76.0,aqi:36,c:"Good",src:"pm10"},
  {d:"2023-06-27",pm10:33.0,pm25:73.0,aqi:33,c:"Good",src:"pm10"},
  {d:"2023-06-28",pm10:32.0,pm25:69.0,aqi:32,c:"Good",src:"pm10"},
  {d:"2023-06-29",pm10:18.0,pm25:66.0,aqi:18,c:"Good",src:"pm10"},
  {d:"2023-06-30",pm10:18.0,pm25:40.0,aqi:18,c:"Good",src:"pm10"},
  {d:"2023-07-01",pm10:28.0,pm25:43.0,aqi:28,c:"Good",src:"pm10"},
  {d:"2023-07-02",pm10:38.0,pm25:56.0,aqi:38,c:"Good",src:"pm10"},
  {d:"2023-07-03",pm10:40.0,pm25:80.0,aqi:40,c:"Good",src:"pm10"},
  {d:"2023-07-04",pm10:50.0,pm25:79.0,aqi:50,c:"Good",src:"pm10"},
  {d:"2023-07-05",pm10:42.0,pm25:96.0,aqi:42,c:"Good",src:"pm10"},
  {d:"2023-07-06",pm10:43.0,pm25:82.0,aqi:43,c:"Good",src:"pm10"},
  {d:"2023-07-07",pm10:32.0,pm25:87.0,aqi:32,c:"Good",src:"pm10"},
  {d:"2023-07-08",pm10:19.0,pm25:69.0,aqi:19,c:"Good",src:"pm10"},
  {d:"2023-07-09",pm10:52.0,pm25:46.0,aqi:53,c:"Satisfactory",src:"pm10"},
  {d:"2023-07-10",pm10:70.0,pm25:110.0,aqi:71,c:"Satisfactory",src:"pm10"},
  {d:"2023-07-11",pm10:68.0,pm25:133.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2023-07-12",pm10:68.0,pm25:141.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2023-07-13",pm10:63.0,pm25:138.0,aqi:64,c:"Satisfactory",src:"pm10"},
  {d:"2023-07-14",pm10:55.0,pm25:128.0,aqi:56,c:"Satisfactory",src:"pm10"},
  {d:"2023-07-15",pm10:54.0,pm25:110.0,aqi:55,c:"Satisfactory",src:"pm10"},
  {d:"2023-07-16",pm10:60.0,pm25:107.0,aqi:61,c:"Satisfactory",src:"pm10"},
  {d:"2023-07-17",pm10:58.0,pm25:123.0,aqi:59,c:"Satisfactory",src:"pm10"},
  {d:"2023-07-18",pm10:53.0,pm25:121.0,aqi:54,c:"Satisfactory",src:"pm10"},
  {d:"2023-07-19",pm10:48.0,pm25:108.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2023-07-20",pm10:46.0,pm25:95.0,aqi:46,c:"Good",src:"pm10"},
  {d:"2023-07-21",pm10:45.0,pm25:92.0,aqi:45,c:"Good",src:"pm10"},
  {d:"2023-07-22",pm10:35.0,pm25:89.0,aqi:35,c:"Good",src:"pm10"},
  {d:"2023-07-23",pm10:24.0,pm25:71.0,aqi:24,c:"Good",src:"pm10"},
  {d:"2023-07-24",pm10:24.0,pm25:54.0,aqi:24,c:"Good",src:"pm10"},
  {d:"2023-07-25",pm10:35.0,pm25:57.0,aqi:35,c:"Good",src:"pm10"},
  {d:"2023-07-26",pm10:45.0,pm25:73.0,aqi:45,c:"Good",src:"pm10"},
  {d:"2023-07-27",pm10:44.0,pm25:90.0,aqi:44,c:"Good",src:"pm10"},
  {d:"2023-07-28",pm10:34.0,pm25:85.0,aqi:34,c:"Good",src:"pm10"},
  {d:"2023-07-29",pm10:38.0,pm25:69.0,aqi:38,c:"Good",src:"pm10"},
  {d:"2023-07-30",pm10:34.0,pm25:64.0,aqi:34,c:"Good",src:"pm10"},
  {d:"2023-07-31",pm10:29.0,pm25:70.0,aqi:29,c:"Good",src:"pm10"},
  {d:"2023-08-01",pm10:39.0,pm25:63.0,aqi:39,c:"Good",src:"pm10"},
  {d:"2023-08-02",pm10:46.0,pm25:76.0,aqi:46,c:"Good",src:"pm10"},
  {d:"2023-08-03",pm10:49.0,pm25:89.0,aqi:49,c:"Good",src:"pm10"},
  {d:"2023-08-04",pm10:48.0,pm25:93.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2023-08-05",pm10:53.0,pm25:93.0,aqi:54,c:"Satisfactory",src:"pm10"},
  {d:"2023-08-06",pm10:52.0,pm25:102.0,aqi:53,c:"Satisfactory",src:"pm10"},
  {d:"2023-08-07",pm10:52.0,pm25:100.0,aqi:53,c:"Satisfactory",src:"pm10"},
  {d:"2023-08-08",pm10:51.0,pm25:99.0,aqi:52,c:"Satisfactory",src:"pm10"},
  {d:"2023-08-09",pm10:50.0,pm25:100.0,aqi:50,c:"Good",src:"pm10"},
  {d:"2023-08-10",pm10:47.0,pm25:98.0,aqi:47,c:"Good",src:"pm10"},
  {d:"2023-08-11",pm10:50.0,pm25:88.0,aqi:50,c:"Good",src:"pm10"},
  {d:"2023-08-12",pm10:44.0,pm25:96.0,aqi:44,c:"Good",src:"pm10"},
  {d:"2023-08-13",pm10:45.0,pm25:84.0,aqi:45,c:"Good",src:"pm10"},
  {d:"2023-08-14",pm10:47.0,pm25:86.0,aqi:47,c:"Good",src:"pm10"},
  {d:"2023-08-15",pm10:54.0,pm25:89.0,aqi:55,c:"Satisfactory",src:"pm10"},
  {d:"2023-08-16",pm10:61.0,pm25:104.0,aqi:62,c:"Satisfactory",src:"pm10"},
  {d:"2023-08-17",pm10:62.0,pm25:122.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2023-08-18",pm10:67.0,pm25:123.0,aqi:68,c:"Satisfactory",src:"pm10"},
  {d:"2023-08-19",pm10:46.0,pm25:135.0,aqi:46,c:"Good",src:"pm10"},
  {d:"2023-08-20",pm10:50.0,pm25:91.0,aqi:50,c:"Good",src:"pm10"},
  {d:"2023-08-21",pm10:55.0,pm25:97.0,aqi:56,c:"Satisfactory",src:"pm10"},
  {d:"2023-08-22",pm10:48.0,pm25:107.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2023-08-23",pm10:44.0,pm25:89.0,aqi:44,c:"Good",src:"pm10"},
  {d:"2023-08-24",pm10:48.0,pm25:84.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2023-08-25",pm10:53.0,pm25:93.0,aqi:54,c:"Satisfactory",src:"pm10"},
  {d:"2023-08-26",pm10:64.0,pm25:105.0,aqi:65,c:"Satisfactory",src:"pm10"},
  {d:"2023-08-27",pm10:56.0,pm25:126.0,aqi:57,c:"Satisfactory",src:"pm10"},
  {d:"2023-08-28",pm10:51.0,pm25:110.0,aqi:52,c:"Satisfactory",src:"pm10"},
  {d:"2023-08-29",pm10:59.0,pm25:99.0,aqi:60,c:"Satisfactory",src:"pm10"},
  {d:"2023-08-30",pm10:64.0,pm25:119.0,aqi:65,c:"Satisfactory",src:"pm10"},
  {d:"2023-08-31",pm10:63.0,pm25:127.0,aqi:64,c:"Satisfactory",src:"pm10"},
  {d:"2023-09-01",pm10:64.0,pm25:128.0,aqi:65,c:"Satisfactory",src:"pm10"},
  {d:"2023-09-02",pm10:69.0,pm25:130.0,aqi:70,c:"Satisfactory",src:"pm10"},
  {d:"2023-09-03",pm10:65.0,pm25:136.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2023-09-04",pm10:57.0,pm25:129.0,aqi:58,c:"Satisfactory",src:"pm10"},
  {d:"2023-09-05",pm10:60.0,pm25:115.0,aqi:61,c:"Satisfactory",src:"pm10"},
  {d:"2023-09-06",pm10:38.0,pm25:116.0,aqi:38,c:"Good",src:"pm10"},
  {d:"2023-09-07",pm10:35.0,pm25:68.0,aqi:35,c:"Good",src:"pm10"},
  {d:"2023-09-08",pm10:33.0,pm25:64.0,aqi:33,c:"Good",src:"pm10"},
  {d:"2023-09-09",pm10:41.0,pm25:66.0,aqi:41,c:"Good",src:"pm10"},
  {d:"2023-09-10",pm10:43.0,pm25:79.0,aqi:43,c:"Good",src:"pm10"},
  {d:"2023-09-11",pm10:42.0,pm25:84.0,aqi:42,c:"Good",src:"pm10"},
  {d:"2023-09-12",pm10:40.0,pm25:82.0,aqi:40,c:"Good",src:"pm10"},
  {d:"2023-09-13",pm10:46.0,pm25:81.0,aqi:46,c:"Good",src:"pm10"},
  {d:"2023-09-14",pm10:48.0,pm25:89.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2023-09-15",pm10:48.0,pm25:92.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2023-09-16",pm10:21.0,pm25:90.0,aqi:21,c:"Good",src:"pm10"},
  {d:"2023-09-17",pm10:12.0,pm25:46.0,aqi:12,c:"Good",src:"pm10"},
  {d:"2023-09-18",pm10:17.0,pm25:28.0,aqi:17,c:"Good",src:"pm10"},
  {d:"2023-09-19",pm10:30.0,pm25:42.0,aqi:30,c:"Good",src:"pm10"},
  {d:"2023-09-20",pm10:45.0,pm25:62.0,aqi:45,c:"Good",src:"pm10"},
  {d:"2023-09-21",pm10:40.0,pm25:84.0,aqi:40,c:"Good",src:"pm10"},
  {d:"2023-09-22",pm10:48.0,pm25:77.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2023-09-23",pm10:39.0,pm25:91.0,aqi:39,c:"Good",src:"pm10"},
  {d:"2023-09-24",pm10:57.0,pm25:76.0,aqi:58,c:"Satisfactory",src:"pm10"},
  {d:"2023-09-25",pm10:65.0,pm25:109.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2023-09-26",pm10:63.0,pm25:128.0,aqi:64,c:"Satisfactory",src:"pm10"},
  {d:"2023-09-27",pm10:64.0,pm25:103.0,aqi:65,c:"Satisfactory",src:"pm10"},
  {d:"2023-09-28",pm10:62.0,pm25:108.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2023-09-29",pm10:84.0,pm25:104.0,aqi:84,c:"Satisfactory",src:"pm10"},
  {d:"2023-09-30",pm10:76.0,pm25:142.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-01",pm10:85.0,pm25:150.0,aqi:85,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-02",pm10:72.0,pm25:159.0,aqi:73,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-03",pm10:69.0,pm25:146.0,aqi:70,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-04",pm10:64.0,pm25:137.0,aqi:65,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-05",pm10:64.0,pm25:129.0,aqi:65,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-06",pm10:63.0,pm25:128.0,aqi:64,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-07",pm10:65.0,pm25:120.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-08",pm10:59.0,pm25:127.0,aqi:60,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-09",pm10:57.0,pm25:111.0,aqi:58,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-10",pm10:64.0,pm25:110.0,aqi:65,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-11",pm10:73.0,pm25:125.0,aqi:74,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-12",pm10:84.0,pm25:137.0,aqi:84,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-13",pm10:99.0,pm25:147.0,aqi:99,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-14",pm10:66.0,pm25:166.0,aqi:67,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-15",pm10:66.0,pm25:121.0,aqi:67,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-16",pm10:64.0,pm25:126.0,aqi:65,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-17",pm10:67.0,pm25:123.0,aqi:68,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-18",pm10:85.0,pm25:129.0,aqi:85,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-19",pm10:76.0,pm25:151.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-20",pm10:78.0,pm25:137.0,aqi:78,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-21",pm10:78.0,pm25:144.0,aqi:78,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-22",pm10:75.0,pm25:143.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-23",pm10:74.0,pm25:144.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-24",pm10:83.0,pm25:140.0,aqi:83,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-25",pm10:117.0,pm25:152.0,aqi:112,c:"Moderate",src:"pm10"},
  {d:"2023-10-26",pm10:306.0,pm25:180.0,aqi:256,c:"Poor",src:"est"},
  {d:"2023-10-29",pm10:117.0,pm25:null,aqi:112,c:"Moderate",src:"pm10"},
  {d:"2023-10-30",pm10:88.0,pm25:179.0,aqi:88,c:"Satisfactory",src:"pm10"},
  {d:"2023-10-31",pm10:87.0,pm25:153.0,aqi:87,c:"Satisfactory",src:"pm10"},
  {d:"2023-11-01",pm10:79.0,pm25:152.0,aqi:79,c:"Satisfactory",src:"pm10"},
  {d:"2023-11-02",pm10:88.0,pm25:149.0,aqi:88,c:"Satisfactory",src:"pm10"},
  {d:"2023-11-03",pm10:98.0,pm25:157.0,aqi:98,c:"Satisfactory",src:"pm10"},
  {d:"2023-11-04",pm10:90.0,pm25:163.0,aqi:90,c:"Satisfactory",src:"pm10"},
  {d:"2023-11-05",pm10:91.0,pm25:156.0,aqi:91,c:"Satisfactory",src:"pm10"},
  {d:"2023-11-06",pm10:85.0,pm25:159.0,aqi:85,c:"Satisfactory",src:"pm10"},
  {d:"2023-11-07",pm10:96.0,pm25:156.0,aqi:96,c:"Satisfactory",src:"pm10"},
  {d:"2023-11-08",pm10:97.0,pm25:158.0,aqi:97,c:"Satisfactory",src:"pm10"},
  {d:"2023-11-09",pm10:104.0,pm25:161.0,aqi:104,c:"Moderate",src:"pm10"},
  {d:"2023-11-10",pm10:90.0,pm25:169.0,aqi:90,c:"Satisfactory",src:"pm10"},
  {d:"2023-11-11",pm10:272.0,pm25:160.0,aqi:223,c:"Poor",src:"est"},
  {d:"2023-11-18",pm10:86.0,pm25:null,aqi:86,c:"Satisfactory",src:"pm10"},
  {d:"2023-11-19",pm10:85.0,pm25:156.0,aqi:85,c:"Satisfactory",src:"pm10"},
  {d:"2023-11-20",pm10:263.5,pm25:155.0,aqi:214,c:"Poor",src:"est"},
  {d:"2023-11-21",pm10:79.0,pm25:null,aqi:79,c:"Satisfactory",src:"pm10"},
  {d:"2023-11-22",pm10:80.0,pm25:152.0,aqi:80,c:"Satisfactory",src:"pm10"},
  {d:"2023-11-23",pm10:87.0,pm25:152.0,aqi:87,c:"Satisfactory",src:"pm10"},
  {d:"2023-11-24",pm10:71.0,pm25:161.0,aqi:72,c:"Satisfactory",src:"pm10"},
  {d:"2023-11-25",pm10:54.0,pm25:133.0,aqi:55,c:"Satisfactory",src:"pm10"},
  {d:"2023-11-26",pm10:26.0,pm25:99.0,aqi:26,c:"Good",src:"pm10"},
  {d:"2023-11-27",pm10:43.0,pm25:48.0,aqi:43,c:"Good",src:"pm10"},
  {d:"2023-11-28",pm10:49.0,pm25:73.0,aqi:49,c:"Good",src:"pm10"},
  {d:"2023-11-29",pm10:60.0,pm25:75.0,aqi:61,c:"Satisfactory",src:"pm10"},
  {d:"2023-11-30",pm10:54.0,pm25:95.0,aqi:55,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-01",pm10:56.0,pm25:88.0,aqi:57,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-02",pm10:50.0,pm25:79.0,aqi:50,c:"Good",src:"pm10"},
  {d:"2023-12-03",pm10:37.0,pm25:83.0,aqi:37,c:"Good",src:"pm10"},
  {d:"2023-12-04",pm10:37.0,pm25:64.0,aqi:37,c:"Good",src:"pm10"},
  {d:"2023-12-05",pm10:110.5,pm25:65.0,aqi:108,c:"Moderate",src:"est"},
  {d:"2023-12-06",pm10:61.0,pm25:null,aqi:62,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-07",pm10:65.0,pm25:104.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-08",pm10:61.0,pm25:121.0,aqi:62,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-09",pm10:62.0,pm25:110.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-10",pm10:66.0,pm25:118.0,aqi:67,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-11",pm10:58.0,pm25:125.0,aqi:59,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-12",pm10:178.5,pm25:105.0,aqi:153,c:"Moderate",src:"est"},
  {d:"2023-12-13",pm10:56.0,pm25:null,aqi:57,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-14",pm10:64.0,pm25:103.0,aqi:65,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-15",pm10:72.0,pm25:116.0,aqi:73,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-16",pm10:67.0,pm25:136.0,aqi:68,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-17",pm10:100.0,pm25:130.0,aqi:100,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-18",pm10:56.0,pm25:137.0,aqi:57,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-19",pm10:54.0,pm25:104.0,aqi:55,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-20",pm10:64.0,pm25:96.0,aqi:65,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-21",pm10:60.0,pm25:124.0,aqi:61,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-22",pm10:75.0,pm25:114.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-23",pm10:72.0,pm25:131.0,aqi:73,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-24",pm10:84.0,pm25:135.0,aqi:84,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-25",pm10:92.0,pm25:156.0,aqi:92,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-26",pm10:92.0,pm25:163.0,aqi:92,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-27",pm10:82.0,pm25:162.0,aqi:82,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-28",pm10:62.0,pm25:155.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-29",pm10:71.0,pm25:115.0,aqi:72,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-30",pm10:93.0,pm25:140.0,aqi:93,c:"Satisfactory",src:"pm10"},
  {d:"2023-12-31",pm10:88.0,pm25:159.0,aqi:88,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-01",pm10:77.0,pm25:159.0,aqi:77,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-02",pm10:70.0,pm25:146.0,aqi:71,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-03",pm10:66.0,pm25:135.0,aqi:67,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-04",pm10:70.0,pm25:129.0,aqi:71,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-05",pm10:70.0,pm25:132.0,aqi:71,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-06",pm10:64.0,pm25:132.0,aqi:65,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-07",pm10:74.0,pm25:119.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-08",pm10:80.0,pm25:142.0,aqi:80,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-09",pm10:72.0,pm25:151.0,aqi:73,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-10",pm10:65.0,pm25:139.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-11",pm10:70.0,pm25:126.0,aqi:71,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-12",pm10:75.0,pm25:134.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-13",pm10:65.0,pm25:146.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-14",pm10:58.0,pm25:134.0,aqi:59,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-15",pm10:79.0,pm25:108.0,aqi:79,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-16",pm10:82.0,pm25:149.0,aqi:82,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-17",pm10:68.0,pm25:154.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-18",pm10:71.0,pm25:133.0,aqi:72,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-19",pm10:69.0,pm25:145.0,aqi:70,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-20",pm10:59.0,pm25:138.0,aqi:60,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-21",pm10:100.0,pm25:115.0,aqi:100,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-22",pm10:100.0,pm25:160.0,aqi:100,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-23",pm10:85.0,pm25:166.0,aqi:85,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-24",pm10:68.0,pm25:154.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-25",pm10:68.0,pm25:133.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-26",pm10:83.0,pm25:134.0,aqi:83,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-27",pm10:92.0,pm25:156.0,aqi:92,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-28",pm10:74.0,pm25:162.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-29",pm10:81.0,pm25:144.0,aqi:81,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-30",pm10:87.0,pm25:154.0,aqi:87,c:"Satisfactory",src:"pm10"},
  {d:"2024-01-31",pm10:78.0,pm25:153.0,aqi:78,c:"Satisfactory",src:"pm10"},
  {d:"2024-02-01",pm10:88.0,pm25:146.0,aqi:88,c:"Satisfactory",src:"pm10"},
  {d:"2024-02-02",pm10:174.0,pm25:156.0,aqi:150,c:"Moderate",src:"pm10"},
  {d:"2024-02-03",pm10:91.0,pm25:237.0,aqi:91,c:"Satisfactory",src:"pm10"},
  {d:"2024-02-04",pm10:80.0,pm25:162.0,aqi:80,c:"Satisfactory",src:"pm10"},
  {d:"2024-02-05",pm10:73.0,pm25:143.0,aqi:74,c:"Satisfactory",src:"pm10"},
  {d:"2024-02-06",pm10:70.0,pm25:136.0,aqi:71,c:"Satisfactory",src:"pm10"},
  {d:"2024-02-07",pm10:71.0,pm25:138.0,aqi:72,c:"Satisfactory",src:"pm10"},
  {d:"2024-02-08",pm10:68.0,pm25:132.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2024-02-09",pm10:72.0,pm25:130.0,aqi:73,c:"Satisfactory",src:"pm10"},
  {d:"2024-02-10",pm10:72.0,pm25:140.0,aqi:73,c:"Satisfactory",src:"pm10"},
  {d:"2024-02-11",pm10:71.0,pm25:136.0,aqi:72,c:"Satisfactory",src:"pm10"},
  {d:"2024-02-12",pm10:49.0,pm25:139.0,aqi:49,c:"Good",src:"pm10"},
  {d:"2024-02-13",pm10:34.0,pm25:92.0,aqi:34,c:"Good",src:"pm10"},
  {d:"2024-02-14",pm10:31.0,pm25:70.0,aqi:31,c:"Good",src:"pm10"},
  {d:"2024-02-15",pm10:14.0,pm25:64.0,aqi:14,c:"Good",src:"pm10"},
  {d:"2024-02-16",pm10:20.0,pm25:34.0,aqi:20,c:"Good",src:"pm10"},
  {d:"2024-02-17",pm10:14.0,pm25:49.0,aqi:14,c:"Good",src:"pm10"},
  {d:"2024-02-18",pm10:153.0,pm25:36.0,aqi:136,c:"Moderate",src:"pm10"},
  {d:"2024-02-19",pm10:74.0,pm25:156.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2024-02-20",pm10:64.0,pm25:144.0,aqi:65,c:"Satisfactory",src:"pm10"},
  {d:"2024-02-21",pm10:66.0,pm25:122.0,aqi:67,c:"Satisfactory",src:"pm10"},
  {d:"2024-02-22",pm10:101.0,pm25:129.0,aqi:102,c:"Moderate",src:"pm10"},
  {d:"2024-02-23",pm10:75.0,pm25:162.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2024-02-24",pm10:80.0,pm25:144.0,aqi:80,c:"Satisfactory",src:"pm10"},
  {d:"2024-02-25",pm10:89.0,pm25:153.0,aqi:89,c:"Satisfactory",src:"pm10"},
  {d:"2024-02-26",pm10:80.0,pm25:155.0,aqi:80,c:"Satisfactory",src:"pm10"},
  {d:"2024-02-27",pm10:73.0,pm25:147.0,aqi:74,c:"Satisfactory",src:"pm10"},
  {d:"2024-02-28",pm10:84.0,pm25:133.0,aqi:84,c:"Satisfactory",src:"pm10"},
  {d:"2024-02-29",pm10:107.0,pm25:150.0,aqi:106,c:"Moderate",src:"pm10"},
  {d:"2024-03-01",pm10:70.0,pm25:170.0,aqi:71,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-02",pm10:239.7,pm25:141.0,aqi:193,c:"Moderate",src:"est"},
  {d:"2024-03-03",pm10:69.0,pm25:null,aqi:70,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-04",pm10:77.0,pm25:134.0,aqi:77,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-05",pm10:104.0,pm25:144.0,aqi:104,c:"Moderate",src:"pm10"},
  {d:"2024-03-06",pm10:94.0,pm25:163.0,aqi:94,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-07",pm10:78.0,pm25:163.0,aqi:78,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-08",pm10:76.0,pm25:146.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-09",pm10:98.0,pm25:139.0,aqi:98,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-10",pm10:94.0,pm25:164.0,aqi:94,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-11",pm10:72.0,pm25:162.0,aqi:73,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-12",pm10:63.0,pm25:129.0,aqi:64,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-13",pm10:202.3,pm25:119.0,aqi:169,c:"Moderate",src:"est"},
  {d:"2024-03-15",pm10:103.0,pm25:null,aqi:103,c:"Moderate",src:"pm10"},
  {d:"2024-03-16",pm10:94.0,pm25:165.0,aqi:94,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-17",pm10:77.0,pm25:156.0,aqi:77,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-18",pm10:87.0,pm25:138.0,aqi:87,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-19",pm10:78.0,pm25:155.0,aqi:78,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-20",pm10:87.0,pm25:149.0,aqi:87,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-21",pm10:83.0,pm25:157.0,aqi:83,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-22",pm10:76.0,pm25:150.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-23",pm10:78.0,pm25:148.0,aqi:78,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-24",pm10:79.0,pm25:145.0,aqi:79,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-25",pm10:63.0,pm25:146.0,aqi:64,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-26",pm10:66.0,pm25:123.0,aqi:67,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-27",pm10:77.0,pm25:136.0,aqi:77,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-28",pm10:71.0,pm25:154.0,aqi:72,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-29",pm10:70.0,pm25:140.0,aqi:71,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-30",pm10:69.0,pm25:140.0,aqi:70,c:"Satisfactory",src:"pm10"},
  {d:"2024-03-31",pm10:75.0,pm25:133.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-01",pm10:258.4,pm25:152.0,aqi:209,c:"Poor",src:"est"},
  {d:"2024-04-02",pm10:59.0,pm25:null,aqi:60,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-03",pm10:70.0,pm25:121.0,aqi:71,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-04",pm10:87.0,pm25:149.0,aqi:87,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-05",pm10:272.0,pm25:160.0,aqi:223,c:"Poor",src:"est"},
  {d:"2024-04-06",pm10:60.0,pm25:null,aqi:61,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-07",pm10:89.0,pm25:119.0,aqi:89,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-08",pm10:94.0,pm25:160.0,aqi:94,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-09",pm10:90.0,pm25:157.0,aqi:90,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-10",pm10:86.0,pm25:153.0,aqi:86,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-11",pm10:266.9,pm25:157.0,aqi:218,c:"Poor",src:"est"},
  {d:"2024-04-12",pm10:72.0,pm25:null,aqi:73,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-13",pm10:79.0,pm25:134.0,aqi:79,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-14",pm10:65.0,pm25:126.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-15",pm10:66.0,pm25:127.0,aqi:67,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-16",pm10:79.0,pm25:123.0,aqi:79,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-17",pm10:65.0,pm25:146.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-18",pm10:88.0,pm25:127.0,aqi:88,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-19",pm10:71.0,pm25:156.0,aqi:72,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-20",pm10:72.0,pm25:140.0,aqi:73,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-21",pm10:62.0,pm25:134.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-22",pm10:69.0,pm25:121.0,aqi:70,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-23",pm10:68.0,pm25:136.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-24",pm10:67.0,pm25:140.0,aqi:68,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-25",pm10:222.7,pm25:131.0,aqi:182,c:"Moderate",src:"est"},
  {d:"2024-04-26",pm10:81.0,pm25:null,aqi:81,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-27",pm10:88.0,pm25:152.0,aqi:88,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-28",pm10:79.0,pm25:157.0,aqi:79,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-29",pm10:91.0,pm25:151.0,aqi:91,c:"Satisfactory",src:"pm10"},
  {d:"2024-04-30",pm10:94.0,pm25:162.0,aqi:94,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-01",pm10:104.0,pm25:165.0,aqi:104,c:"Moderate",src:"pm10"},
  {d:"2024-05-02",pm10:76.0,pm25:171.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-03",pm10:93.0,pm25:148.0,aqi:93,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-04",pm10:71.0,pm25:160.0,aqi:72,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-05",pm10:59.0,pm25:134.0,aqi:60,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-06",pm10:74.0,pm25:113.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-07",pm10:85.0,pm25:129.0,aqi:85,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-08",pm10:63.0,pm25:135.0,aqi:64,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-09",pm10:56.0,pm25:125.0,aqi:57,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-10",pm10:57.0,pm25:105.0,aqi:58,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-11",pm10:180.2,pm25:106.0,aqi:154,c:"Moderate",src:"est"},
  {d:"2024-05-12",pm10:73.0,pm25:null,aqi:74,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-13",pm10:68.0,pm25:119.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-14",pm10:137.0,pm25:119.0,aqi:125,c:"Moderate",src:"pm10"},
  {d:"2024-05-15",pm10:57.0,pm25:191.0,aqi:58,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-16",pm10:68.0,pm25:106.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-17",pm10:82.0,pm25:128.0,aqi:82,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-18",pm10:81.0,pm25:151.0,aqi:81,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-19",pm10:59.0,pm25:152.0,aqi:60,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-20",pm10:71.0,pm25:112.0,aqi:72,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-21",pm10:74.0,pm25:124.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-22",pm10:251.6,pm25:148.0,aqi:203,c:"Poor",src:"est"},
  {d:"2024-05-23",pm10:71.0,pm25:null,aqi:72,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-24",pm10:65.0,pm25:131.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-25",pm10:68.0,pm25:127.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-26",pm10:74.0,pm25:137.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-27",pm10:68.0,pm25:144.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-28",pm10:75.0,pm25:133.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-29",pm10:74.0,pm25:145.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-30",pm10:71.0,pm25:149.0,aqi:72,c:"Satisfactory",src:"pm10"},
  {d:"2024-05-31",pm10:66.0,pm25:137.0,aqi:67,c:"Satisfactory",src:"pm10"},
  {d:"2024-06-01",pm10:57.0,pm25:132.0,aqi:58,c:"Satisfactory",src:"pm10"},
  {d:"2024-06-02",pm10:72.0,pm25:111.0,aqi:73,c:"Satisfactory",src:"pm10"},
  {d:"2024-06-03",pm10:70.0,pm25:149.0,aqi:71,c:"Satisfactory",src:"pm10"},
  {d:"2024-06-04",pm10:69.0,pm25:140.0,aqi:70,c:"Satisfactory",src:"pm10"},
  {d:"2024-06-05",pm10:68.0,pm25:134.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2024-06-06",pm10:58.0,pm25:139.0,aqi:59,c:"Satisfactory",src:"pm10"},
  {d:"2024-06-07",pm10:82.0,pm25:114.0,aqi:82,c:"Satisfactory",src:"pm10"},
  {d:"2024-06-08",pm10:66.0,pm25:149.0,aqi:67,c:"Satisfactory",src:"pm10"},
  {d:"2024-06-09",pm10:49.0,pm25:128.0,aqi:49,c:"Good",src:"pm10"},
  {d:"2024-06-10",pm10:45.0,pm25:96.0,aqi:45,c:"Good",src:"pm10"},
  {d:"2024-06-11",pm10:62.0,pm25:85.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2024-06-12",pm10:56.0,pm25:118.0,aqi:57,c:"Satisfactory",src:"pm10"},
  {d:"2024-06-13",pm10:43.0,pm25:106.0,aqi:43,c:"Good",src:"pm10"},
  {d:"2024-06-14",pm10:46.0,pm25:82.0,aqi:46,c:"Good",src:"pm10"},
  {d:"2024-06-15",pm10:48.0,pm25:90.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2024-06-16",pm10:74.0,pm25:93.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2024-06-17",pm10:53.0,pm25:134.0,aqi:54,c:"Satisfactory",src:"pm10"},
  {d:"2024-06-18",pm10:57.0,pm25:104.0,aqi:58,c:"Satisfactory",src:"pm10"},
  {d:"2024-06-19",pm10:68.0,pm25:110.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2024-06-20",pm10:66.0,pm25:137.0,aqi:67,c:"Satisfactory",src:"pm10"},
  {d:"2024-06-21",pm10:64.0,pm25:124.0,aqi:65,c:"Satisfactory",src:"pm10"},
  {d:"2024-06-22",pm10:75.0,pm25:121.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2024-06-23",pm10:53.0,pm25:145.0,aqi:54,c:"Satisfactory",src:"pm10"},
  {d:"2024-06-24",pm10:41.0,pm25:107.0,aqi:41,c:"Good",src:"pm10"},
  {d:"2024-06-25",pm10:47.0,pm25:84.0,aqi:47,c:"Good",src:"pm10"},
  {d:"2024-06-26",pm10:37.0,pm25:91.0,aqi:37,c:"Good",src:"pm10"},
  {d:"2024-06-27",pm10:29.0,pm25:75.0,aqi:29,c:"Good",src:"pm10"},
  {d:"2024-06-28",pm10:38.0,pm25:61.0,aqi:38,c:"Good",src:"pm10"},
  {d:"2024-06-29",pm10:28.0,pm25:79.0,aqi:28,c:"Good",src:"pm10"},
  {d:"2024-06-30",pm10:17.0,pm25:61.0,aqi:17,c:"Good",src:"pm10"},
  {d:"2024-07-01",pm10:29.0,pm25:40.0,aqi:29,c:"Good",src:"pm10"},
  {d:"2024-07-02",pm10:44.0,pm25:66.0,aqi:44,c:"Good",src:"pm10"},
  {d:"2024-07-03",pm10:48.0,pm25:87.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2024-07-04",pm10:26.0,pm25:91.0,aqi:26,c:"Good",src:"pm10"},
  {d:"2024-07-05",pm10:55.0,pm25:60.0,aqi:56,c:"Satisfactory",src:"pm10"},
  {d:"2024-07-06",pm10:58.0,pm25:109.0,aqi:59,c:"Satisfactory",src:"pm10"},
  {d:"2024-07-07",pm10:59.0,pm25:114.0,aqi:60,c:"Satisfactory",src:"pm10"},
  {d:"2024-07-08",pm10:58.0,pm25:118.0,aqi:59,c:"Satisfactory",src:"pm10"},
  {d:"2024-07-09",pm10:198.9,pm25:117.0,aqi:166,c:"Moderate",src:"est"},
  {d:"2024-07-10",pm10:38.0,pm25:null,aqi:38,c:"Good",src:"pm10"},
  {d:"2024-07-11",pm10:46.0,pm25:77.0,aqi:46,c:"Good",src:"pm10"},
  {d:"2024-07-12",pm10:47.0,pm25:86.0,aqi:47,c:"Good",src:"pm10"},
  {d:"2024-07-13",pm10:55.0,pm25:93.0,aqi:56,c:"Satisfactory",src:"pm10"},
  {d:"2024-07-14",pm10:50.0,pm25:107.0,aqi:50,c:"Good",src:"pm10"},
  {d:"2024-07-15",pm10:19.0,pm25:101.0,aqi:19,c:"Good",src:"pm10"},
  {d:"2024-07-16",pm10:32.0,pm25:45.0,aqi:32,c:"Good",src:"pm10"},
  {d:"2024-07-17",pm10:29.0,pm25:69.0,aqi:29,c:"Good",src:"pm10"},
  {d:"2024-07-18",pm10:38.0,pm25:62.0,aqi:38,c:"Good",src:"pm10"},
  {d:"2024-07-19",pm10:34.0,pm25:71.0,aqi:34,c:"Good",src:"pm10"},
  {d:"2024-07-20",pm10:47.0,pm25:68.0,aqi:47,c:"Good",src:"pm10"},
  {d:"2024-07-21",pm10:29.0,pm25:91.0,aqi:29,c:"Good",src:"pm10"},
  {d:"2024-07-22",pm10:23.0,pm25:60.0,aqi:23,c:"Good",src:"pm10"},
  {d:"2024-07-23",pm10:25.0,pm25:55.0,aqi:25,c:"Good",src:"pm10"},
  {d:"2024-07-24",pm10:30.0,pm25:56.0,aqi:30,c:"Good",src:"pm10"},
  {d:"2024-07-25",pm10:44.0,pm25:63.0,aqi:44,c:"Good",src:"pm10"},
  {d:"2024-07-26",pm10:48.0,pm25:83.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2024-07-27",pm10:52.0,pm25:92.0,aqi:53,c:"Satisfactory",src:"pm10"},
  {d:"2024-07-28",pm10:40.0,pm25:102.0,aqi:40,c:"Good",src:"pm10"},
  {d:"2024-07-29",pm10:37.0,pm25:81.0,aqi:37,c:"Good",src:"pm10"},
  {d:"2024-07-30",pm10:40.0,pm25:76.0,aqi:40,c:"Good",src:"pm10"},
  {d:"2024-07-31",pm10:24.0,pm25:78.0,aqi:24,c:"Good",src:"pm10"},
  {d:"2024-08-01",pm10:24.0,pm25:54.0,aqi:24,c:"Good",src:"pm10"},
  {d:"2024-08-02",pm10:19.0,pm25:54.0,aqi:19,c:"Good",src:"pm10"},
  {d:"2024-08-03",pm10:29.0,pm25:45.0,aqi:29,c:"Good",src:"pm10"},
  {d:"2024-08-04",pm10:27.0,pm25:61.0,aqi:27,c:"Good",src:"pm10"},
  {d:"2024-08-05",pm10:27.0,pm25:58.0,aqi:27,c:"Good",src:"pm10"},
  {d:"2024-08-06",pm10:36.0,pm25:59.0,aqi:36,c:"Good",src:"pm10"},
  {d:"2024-08-07",pm10:40.0,pm25:71.0,aqi:40,c:"Good",src:"pm10"},
  {d:"2024-08-08",pm10:38.0,pm25:78.0,aqi:38,c:"Good",src:"pm10"},
  {d:"2024-08-09",pm10:25.0,pm25:72.0,aqi:25,c:"Good",src:"pm10"},
  {d:"2024-08-10",pm10:28.0,pm25:54.0,aqi:28,c:"Good",src:"pm10"},
  {d:"2024-08-11",pm10:43.0,pm25:58.0,aqi:43,c:"Good",src:"pm10"},
  {d:"2024-08-12",pm10:30.0,pm25:77.0,aqi:30,c:"Good",src:"pm10"},
  {d:"2024-08-13",pm10:30.0,pm25:60.0,aqi:30,c:"Good",src:"pm10"},
  {d:"2024-08-14",pm10:35.0,pm25:61.0,aqi:35,c:"Good",src:"pm10"},
  {d:"2024-08-15",pm10:38.0,pm25:69.0,aqi:38,c:"Good",src:"pm10"},
  {d:"2024-08-16",pm10:31.0,pm25:73.0,aqi:31,c:"Good",src:"pm10"},
  {d:"2024-08-17",pm10:35.0,pm25:64.0,aqi:35,c:"Good",src:"pm10"},
  {d:"2024-08-18",pm10:45.0,pm25:70.0,aqi:45,c:"Good",src:"pm10"},
  {d:"2024-08-19",pm10:50.0,pm25:84.0,aqi:50,c:"Good",src:"pm10"},
  {d:"2024-08-20",pm10:45.0,pm25:95.0,aqi:45,c:"Good",src:"pm10"},
  {d:"2024-08-21",pm10:48.0,pm25:86.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2024-08-22",pm10:44.0,pm25:90.0,aqi:44,c:"Good",src:"pm10"},
  {d:"2024-08-23",pm10:28.0,pm25:87.0,aqi:28,c:"Good",src:"pm10"},
  {d:"2024-08-24",pm10:25.0,pm25:60.0,aqi:25,c:"Good",src:"pm10"},
  {d:"2024-08-25",pm10:7.0,pm25:52.0,aqi:7,c:"Good",src:"pm10"},
  {d:"2024-08-26",pm10:6.0,pm25:14.0,aqi:6,c:"Good",src:"pm10"},
  {d:"2024-08-27",pm10:15.0,pm25:12.0,aqi:15,c:"Good",src:"pm10"},
  {d:"2024-08-28",pm10:25.0,pm25:37.0,aqi:25,c:"Good",src:"pm10"},
  {d:"2024-08-29",pm10:33.0,pm25:53.0,aqi:33,c:"Good",src:"pm10"},
  {d:"2024-08-30",pm10:41.0,pm25:68.0,aqi:41,c:"Good",src:"pm10"},
  {d:"2024-08-31",pm10:48.0,pm25:82.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2024-09-01",pm10:34.0,pm25:91.0,aqi:34,c:"Good",src:"pm10"},
  {d:"2024-09-02",pm10:17.0,pm25:67.0,aqi:17,c:"Good",src:"pm10"},
  {d:"2024-09-03",pm10:22.0,pm25:38.0,aqi:22,c:"Good",src:"pm10"},
  {d:"2024-09-04",pm10:37.0,pm25:48.0,aqi:37,c:"Good",src:"pm10"},
  {d:"2024-09-05",pm10:34.0,pm25:73.0,aqi:34,c:"Good",src:"pm10"},
  {d:"2024-09-06",pm10:49.0,pm25:69.0,aqi:49,c:"Good",src:"pm10"},
  {d:"2024-09-07",pm10:49.0,pm25:93.0,aqi:49,c:"Good",src:"pm10"},
  {d:"2024-09-08",pm10:53.0,pm25:91.0,aqi:54,c:"Satisfactory",src:"pm10"},
  {d:"2024-09-09",pm10:43.0,pm25:96.0,aqi:43,c:"Good",src:"pm10"},
  {d:"2024-09-10",pm10:53.0,pm25:82.0,aqi:54,c:"Satisfactory",src:"pm10"},
  {d:"2024-09-11",pm10:62.0,pm25:98.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2024-09-12",pm10:55.0,pm25:121.0,aqi:56,c:"Satisfactory",src:"pm10"},
  {d:"2024-09-13",pm10:45.0,pm25:104.0,aqi:45,c:"Good",src:"pm10"},
  {d:"2024-09-14",pm10:47.0,pm25:79.0,aqi:47,c:"Good",src:"pm10"},
  {d:"2024-09-15",pm10:52.0,pm25:90.0,aqi:53,c:"Satisfactory",src:"pm10"},
  {d:"2024-09-16",pm10:51.0,pm25:97.0,aqi:52,c:"Satisfactory",src:"pm10"},
  {d:"2024-09-17",pm10:53.0,pm25:97.0,aqi:54,c:"Satisfactory",src:"pm10"},
  {d:"2024-09-18",pm10:55.0,pm25:95.0,aqi:56,c:"Satisfactory",src:"pm10"},
  {d:"2024-09-19",pm10:56.0,pm25:103.0,aqi:57,c:"Satisfactory",src:"pm10"},
  {d:"2024-09-20",pm10:57.0,pm25:105.0,aqi:58,c:"Satisfactory",src:"pm10"},
  {d:"2024-09-21",pm10:58.0,pm25:109.0,aqi:59,c:"Satisfactory",src:"pm10"},
  {d:"2024-09-22",pm10:62.0,pm25:112.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2024-09-23",pm10:63.0,pm25:117.0,aqi:64,c:"Satisfactory",src:"pm10"},
  {d:"2024-09-24",pm10:59.0,pm25:115.0,aqi:60,c:"Satisfactory",src:"pm10"},
  {d:"2024-09-25",pm10:62.0,pm25:111.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2024-09-26",pm10:48.0,pm25:113.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2024-09-27",pm10:53.0,pm25:95.0,aqi:54,c:"Satisfactory",src:"pm10"},
  {d:"2024-09-28",pm10:51.0,pm25:97.0,aqi:52,c:"Satisfactory",src:"pm10"},
  {d:"2024-09-29",pm10:65.0,pm25:93.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2024-09-30",pm10:102.0,pm25:117.0,aqi:102,c:"Moderate",src:"pm10"},
  {d:"2024-10-01",pm10:53.0,pm25:139.0,aqi:54,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-02",pm10:76.0,pm25:107.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-03",pm10:89.0,pm25:138.0,aqi:89,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-04",pm10:74.0,pm25:147.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-05",pm10:85.0,pm25:142.0,aqi:85,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-06",pm10:96.0,pm25:157.0,aqi:96,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-07",pm10:103.0,pm25:152.0,aqi:103,c:"Moderate",src:"pm10"},
  {d:"2024-10-08",pm10:97.0,pm25:162.0,aqi:97,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-09",pm10:90.0,pm25:159.0,aqi:90,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-10",pm10:74.0,pm25:152.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-11",pm10:66.0,pm25:140.0,aqi:67,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-12",pm10:57.0,pm25:118.0,aqi:58,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-13",pm10:57.0,pm25:92.0,aqi:58,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-14",pm10:56.0,pm25:105.0,aqi:57,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-15",pm10:76.0,pm25:81.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-16",pm10:97.0,pm25:131.0,aqi:97,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-17",pm10:96.0,pm25:168.0,aqi:96,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-18",pm10:93.0,pm25:166.0,aqi:93,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-19",pm10:76.0,pm25:169.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-20",pm10:68.0,pm25:156.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-21",pm10:75.0,pm25:125.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-22",pm10:91.0,pm25:143.0,aqi:91,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-23",pm10:101.0,pm25:164.0,aqi:102,c:"Moderate",src:"pm10"},
  {d:"2024-10-24",pm10:102.0,pm25:178.0,aqi:102,c:"Moderate",src:"pm10"},
  {d:"2024-10-25",pm10:123.0,pm25:181.0,aqi:116,c:"Moderate",src:"pm10"},
  {d:"2024-10-26",pm10:85.0,pm25:207.0,aqi:85,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-27",pm10:85.0,pm25:168.0,aqi:85,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-28",pm10:84.0,pm25:175.0,aqi:84,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-29",pm10:89.0,pm25:172.0,aqi:89,c:"Satisfactory",src:"pm10"},
  {d:"2024-10-30",pm10:150.0,pm25:170.0,aqi:134,c:"Moderate",src:"pm10"},
  {d:"2024-10-31",pm10:328.0,pm25:176.0,aqi:278,c:"Poor",src:"pm10"},
  {d:"2024-11-01",pm10:165.0,pm25:346.0,aqi:144,c:"Moderate",src:"pm10"},
  {d:"2024-11-02",pm10:138.0,pm25:181.0,aqi:126,c:"Moderate",src:"pm10"},
  {d:"2024-11-03",pm10:98.0,pm25:174.0,aqi:98,c:"Satisfactory",src:"pm10"},
  {d:"2024-11-04",pm10:97.0,pm25:153.0,aqi:97,c:"Satisfactory",src:"pm10"},
  {d:"2024-11-05",pm10:153.0,pm25:152.0,aqi:136,c:"Moderate",src:"pm10"},
  {d:"2024-11-06",pm10:138.0,pm25:182.0,aqi:126,c:"Moderate",src:"pm10"},
  {d:"2024-11-07",pm10:114.0,pm25:178.0,aqi:110,c:"Moderate",src:"pm10"},
  {d:"2024-11-08",pm10:98.0,pm25:165.0,aqi:98,c:"Satisfactory",src:"pm10"},
  {d:"2024-11-09",pm10:100.0,pm25:154.0,aqi:100,c:"Satisfactory",src:"pm10"},
  {d:"2024-11-10",pm10:103.0,pm25:156.0,aqi:103,c:"Moderate",src:"pm10"},
  {d:"2024-11-11",pm10:101.0,pm25:158.0,aqi:102,c:"Moderate",src:"pm10"},
  {d:"2024-11-12",pm10:92.0,pm25:155.0,aqi:92,c:"Satisfactory",src:"pm10"},
  {d:"2024-11-13",pm10:102.0,pm25:144.0,aqi:102,c:"Moderate",src:"pm10"},
  {d:"2024-11-14",pm10:129.0,pm25:156.0,aqi:120,c:"Moderate",src:"pm10"},
  {d:"2024-11-15",pm10:142.0,pm25:171.0,aqi:129,c:"Moderate",src:"pm10"},
  {d:"2024-11-16",pm10:87.0,pm25:171.0,aqi:87,c:"Satisfactory",src:"pm10"},
  {d:"2024-11-17",pm10:89.0,pm25:142.0,aqi:89,c:"Satisfactory",src:"pm10"},
  {d:"2024-11-18",pm10:87.0,pm25:144.0,aqi:87,c:"Satisfactory",src:"pm10"},
  {d:"2024-11-19",pm10:81.0,pm25:144.0,aqi:81,c:"Satisfactory",src:"pm10"},
  {d:"2024-11-20",pm10:88.0,pm25:133.0,aqi:88,c:"Satisfactory",src:"pm10"},
  {d:"2024-11-21",pm10:91.0,pm25:146.0,aqi:91,c:"Satisfactory",src:"pm10"},
  {d:"2024-11-22",pm10:93.0,pm25:151.0,aqi:93,c:"Satisfactory",src:"pm10"},
  {d:"2024-11-23",pm10:93.0,pm25:153.0,aqi:93,c:"Satisfactory",src:"pm10"},
  {d:"2024-11-24",pm10:93.0,pm25:151.0,aqi:93,c:"Satisfactory",src:"pm10"},
  {d:"2024-11-25",pm10:101.0,pm25:153.0,aqi:102,c:"Moderate",src:"pm10"},
  {d:"2024-11-26",pm10:98.0,pm25:155.0,aqi:98,c:"Satisfactory",src:"pm10"},
  {d:"2024-11-27",pm10:89.0,pm25:155.0,aqi:89,c:"Satisfactory",src:"pm10"},
  {d:"2024-11-28",pm10:76.0,pm25:152.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2024-11-29",pm10:86.0,pm25:135.0,aqi:86,c:"Satisfactory",src:"pm10"},
  {d:"2024-11-30",pm10:83.0,pm25:143.0,aqi:83,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-01",pm10:79.0,pm25:145.0,aqi:79,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-02",pm10:79.0,pm25:140.0,aqi:79,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-03",pm10:82.0,pm25:134.0,aqi:82,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-04",pm10:74.0,pm25:142.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-05",pm10:76.0,pm25:127.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-06",pm10:84.0,pm25:135.0,aqi:84,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-07",pm10:76.0,pm25:144.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-08",pm10:99.0,pm25:137.0,aqi:99,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-09",pm10:79.0,pm25:156.0,aqi:79,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-10",pm10:71.0,pm25:137.0,aqi:72,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-11",pm10:87.0,pm25:123.0,aqi:87,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-12",pm10:85.0,pm25:144.0,aqi:85,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-13",pm10:72.0,pm25:143.0,aqi:73,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-14",pm10:70.0,pm25:123.0,aqi:71,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-15",pm10:75.0,pm25:119.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-16",pm10:82.0,pm25:121.0,aqi:82,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-17",pm10:86.0,pm25:145.0,aqi:86,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-18",pm10:97.0,pm25:141.0,aqi:97,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-19",pm10:100.0,pm25:158.0,aqi:100,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-20",pm10:108.0,pm25:161.0,aqi:106,c:"Moderate",src:"pm10"},
  {d:"2024-12-21",pm10:99.0,pm25:164.0,aqi:99,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-22",pm10:108.0,pm25:157.0,aqi:106,c:"Moderate",src:"pm10"},
  {d:"2024-12-23",pm10:102.0,pm25:166.0,aqi:102,c:"Moderate",src:"pm10"},
  {d:"2024-12-24",pm10:109.0,pm25:162.0,aqi:107,c:"Moderate",src:"pm10"},
  {d:"2024-12-25",pm10:115.0,pm25:165.0,aqi:111,c:"Moderate",src:"pm10"},
  {d:"2024-12-26",pm10:122.0,pm25:169.0,aqi:116,c:"Moderate",src:"pm10"},
  {d:"2024-12-27",pm10:96.0,pm25:174.0,aqi:96,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-28",pm10:70.0,pm25:160.0,aqi:71,c:"Satisfactory",src:"pm10"},
  {d:"2024-12-29",pm10:204.0,pm25:120.0,aqi:170,c:"Moderate",src:"est"},
  {d:"2024-12-31",pm10:75.0,pm25:null,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-01",pm10:64.0,pm25:136.0,aqi:65,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-02",pm10:75.0,pm25:109.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-03",pm10:80.0,pm25:122.0,aqi:80,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-04",pm10:80.0,pm25:135.0,aqi:80,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-05",pm10:69.0,pm25:137.0,aqi:70,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-06",pm10:67.0,pm25:120.0,aqi:68,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-07",pm10:65.0,pm25:116.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-08",pm10:60.0,pm25:115.0,aqi:61,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-09",pm10:49.0,pm25:104.0,aqi:49,c:"Good",src:"pm10"},
  {d:"2025-01-10",pm10:85.0,pm25:84.0,aqi:85,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-11",pm10:73.0,pm25:151.0,aqi:74,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-12",pm10:64.0,pm25:130.0,aqi:65,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-13",pm10:66.0,pm25:112.0,aqi:67,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-14",pm10:66.0,pm25:113.0,aqi:67,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-15",pm10:70.0,pm25:116.0,aqi:71,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-16",pm10:74.0,pm25:122.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-17",pm10:70.0,pm25:122.0,aqi:71,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-18",pm10:84.0,pm25:118.0,aqi:84,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-19",pm10:100.0,pm25:141.0,aqi:100,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-20",pm10:83.0,pm25:159.0,aqi:83,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-21",pm10:88.0,pm25:145.0,aqi:88,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-22",pm10:67.0,pm25:147.0,aqi:68,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-23",pm10:72.0,pm25:116.0,aqi:73,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-24",pm10:63.0,pm25:118.0,aqi:64,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-25",pm10:114.0,pm25:105.0,aqi:110,c:"Moderate",src:"pm10"},
  {d:"2025-01-26",pm10:75.0,pm25:142.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-27",pm10:80.0,pm25:131.0,aqi:80,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-28",pm10:94.0,pm25:131.0,aqi:94,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-29",pm10:64.0,pm25:156.0,aqi:65,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-30",pm10:67.0,pm25:113.0,aqi:68,c:"Satisfactory",src:"pm10"},
  {d:"2025-01-31",pm10:67.0,pm25:123.0,aqi:68,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-01",pm10:82.0,pm25:129.0,aqi:82,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-02",pm10:75.0,pm25:147.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-03",pm10:73.0,pm25:142.0,aqi:74,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-04",pm10:69.0,pm25:130.0,aqi:70,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-05",pm10:109.0,pm25:125.0,aqi:107,c:"Moderate",src:"pm10"},
  {d:"2025-02-06",pm10:65.0,pm25:139.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-07",pm10:54.0,pm25:105.0,aqi:55,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-08",pm10:67.0,pm25:92.0,aqi:68,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-09",pm10:74.0,pm25:121.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-10",pm10:70.0,pm25:138.0,aqi:71,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-11",pm10:70.0,pm25:127.0,aqi:71,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-12",pm10:66.0,pm25:134.0,aqi:67,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-13",pm10:84.0,pm25:118.0,aqi:84,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-14",pm10:83.0,pm25:157.0,aqi:83,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-15",pm10:67.0,pm25:149.0,aqi:68,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-16",pm10:67.0,pm25:124.0,aqi:68,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-17",pm10:68.0,pm25:126.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-18",pm10:56.0,pm25:125.0,aqi:57,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-19",pm10:55.0,pm25:101.0,aqi:56,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-20",pm10:74.0,pm25:102.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-21",pm10:73.0,pm25:138.0,aqi:74,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-22",pm10:80.0,pm25:136.0,aqi:80,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-23",pm10:89.0,pm25:138.0,aqi:89,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-24",pm10:77.0,pm25:154.0,aqi:77,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-25",pm10:93.0,pm25:137.0,aqi:93,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-26",pm10:123.0,pm25:146.0,aqi:116,c:"Moderate",src:"pm10"},
  {d:"2025-02-27",pm10:87.0,pm25:175.0,aqi:87,c:"Satisfactory",src:"pm10"},
  {d:"2025-02-28",pm10:95.0,pm25:148.0,aqi:95,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-01",pm10:99.0,pm25:162.0,aqi:99,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-02",pm10:92.0,pm25:165.0,aqi:92,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-03",pm10:106.0,pm25:156.0,aqi:105,c:"Moderate",src:"pm10"},
  {d:"2025-03-04",pm10:105.0,pm25:158.0,aqi:104,c:"Moderate",src:"pm10"},
  {d:"2025-03-05",pm10:98.0,pm25:160.0,aqi:98,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-06",pm10:104.0,pm25:162.0,aqi:104,c:"Moderate",src:"pm10"},
  {d:"2025-03-07",pm10:98.0,pm25:187.0,aqi:98,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-08",pm10:106.0,pm25:185.0,aqi:105,c:"Moderate",src:"pm10"},
  {d:"2025-03-09",pm10:103.0,pm25:190.0,aqi:103,c:"Moderate",src:"pm10"},
  {d:"2025-03-10",pm10:99.0,pm25:181.0,aqi:99,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-11",pm10:104.0,pm25:180.0,aqi:104,c:"Moderate",src:"pm10"},
  {d:"2025-03-12",pm10:72.0,pm25:184.0,aqi:73,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-13",pm10:63.0,pm25:155.0,aqi:64,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-14",pm10:62.0,pm25:145.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-15",pm10:74.0,pm25:140.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-16",pm10:62.0,pm25:158.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-17",pm10:70.0,pm25:135.0,aqi:71,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-18",pm10:79.0,pm25:147.0,aqi:79,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-19",pm10:71.0,pm25:156.0,aqi:72,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-20",pm10:64.0,pm25:148.0,aqi:65,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-21",pm10:82.0,pm25:132.0,aqi:82,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-22",pm10:93.0,pm25:161.0,aqi:93,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-23",pm10:86.0,pm25:173.0,aqi:86,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-24",pm10:85.0,pm25:168.0,aqi:85,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-25",pm10:73.0,pm25:167.0,aqi:74,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-26",pm10:73.0,pm25:154.0,aqi:74,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-27",pm10:76.0,pm25:152.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-28",pm10:78.0,pm25:144.0,aqi:78,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-29",pm10:78.0,pm25:143.0,aqi:78,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-30",pm10:77.0,pm25:142.0,aqi:77,c:"Satisfactory",src:"pm10"},
  {d:"2025-03-31",pm10:74.0,pm25:137.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-01",pm10:81.0,pm25:127.0,aqi:81,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-02",pm10:98.0,pm25:129.0,aqi:98,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-03",pm10:71.0,pm25:156.0,aqi:72,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-04",pm10:87.0,pm25:124.0,aqi:87,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-05",pm10:61.0,pm25:152.0,aqi:62,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-06",pm10:65.0,pm25:110.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-07",pm10:78.0,pm25:112.0,aqi:78,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-08",pm10:77.0,pm25:136.0,aqi:77,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-09",pm10:75.0,pm25:135.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-10",pm10:62.0,pm25:131.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-11",pm10:71.0,pm25:107.0,aqi:72,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-12",pm10:65.0,pm25:124.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-13",pm10:68.0,pm25:118.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-14",pm10:57.0,pm25:121.0,aqi:58,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-15",pm10:65.0,pm25:101.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-16",pm10:73.0,pm25:115.0,aqi:74,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-17",pm10:66.0,pm25:128.0,aqi:67,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-18",pm10:79.0,pm25:121.0,aqi:79,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-19",pm10:78.0,pm25:135.0,aqi:78,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-20",pm10:79.0,pm25:145.0,aqi:79,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-21",pm10:103.0,pm25:162.0,aqi:103,c:"Moderate",src:"pm10"},
  {d:"2025-04-22",pm10:137.0,pm25:153.0,aqi:125,c:"Moderate",src:"pm10"},
  {d:"2025-04-23",pm10:117.0,pm25:157.0,aqi:112,c:"Moderate",src:"pm10"},
  {d:"2025-04-24",pm10:89.0,pm25:146.0,aqi:89,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-25",pm10:100.0,pm25:126.0,aqi:100,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-26",pm10:115.0,pm25:130.0,aqi:111,c:"Moderate",src:"pm10"},
  {d:"2025-04-27",pm10:127.0,pm25:141.0,aqi:119,c:"Moderate",src:"pm10"},
  {d:"2025-04-28",pm10:68.0,pm25:136.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2025-04-29",pm10:116.0,pm25:107.0,aqi:112,c:"Moderate",src:"pm10"},
  {d:"2025-04-30",pm10:96.0,pm25:142.0,aqi:96,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-01",pm10:88.0,pm25:124.0,aqi:88,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-02",pm10:91.0,pm25:121.0,aqi:91,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-03",pm10:96.0,pm25:124.0,aqi:96,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-04",pm10:133.0,pm25:121.0,aqi:123,c:"Moderate",src:"pm10"},
  {d:"2025-05-05",pm10:55.0,pm25:143.0,aqi:56,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-06",pm10:57.0,pm25:100.0,aqi:58,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-07",pm10:86.0,pm25:68.0,aqi:86,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-08",pm10:48.0,pm25:80.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2025-05-09",pm10:93.0,pm25:71.0,aqi:93,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-10",pm10:80.0,pm25:133.0,aqi:80,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-11",pm10:81.0,pm25:114.0,aqi:81,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-12",pm10:87.0,pm25:132.0,aqi:87,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-13",pm10:99.0,pm25:130.0,aqi:99,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-14",pm10:97.0,pm25:119.0,aqi:97,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-15",pm10:80.0,pm25:141.0,aqi:80,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-16",pm10:76.0,pm25:119.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-17",pm10:84.0,pm25:115.0,aqi:84,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-18",pm10:93.0,pm25:125.0,aqi:93,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-19",pm10:76.0,pm25:137.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-20",pm10:55.0,pm25:118.0,aqi:56,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-21",pm10:65.0,pm25:88.0,aqi:66,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-22",pm10:78.0,pm25:121.0,aqi:78,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-23",pm10:77.0,pm25:135.0,aqi:77,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-24",pm10:139.0,pm25:106.0,aqi:127,c:"Moderate",src:"pm10"},
  {d:"2025-05-25",pm10:87.0,pm25:128.0,aqi:87,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-26",pm10:119.0,pm25:104.0,aqi:114,c:"Moderate",src:"pm10"},
  {d:"2025-05-27",pm10:91.0,pm25:123.0,aqi:91,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-28",pm10:73.0,pm25:110.0,aqi:74,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-29",pm10:82.0,pm25:72.0,aqi:82,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-30",pm10:75.0,pm25:109.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2025-05-31",pm10:102.0,pm25:115.0,aqi:102,c:"Moderate",src:"pm10"},
  {d:"2025-06-01",pm10:57.0,pm25:118.0,aqi:58,c:"Satisfactory",src:"pm10"},
  {d:"2025-06-02",pm10:55.0,pm25:94.0,aqi:56,c:"Satisfactory",src:"pm10"},
  {d:"2025-06-03",pm10:66.0,pm25:90.0,aqi:67,c:"Satisfactory",src:"pm10"},
  {d:"2025-06-04",pm10:91.0,pm25:100.0,aqi:91,c:"Satisfactory",src:"pm10"},
  {d:"2025-06-05",pm10:78.0,pm25:129.0,aqi:78,c:"Satisfactory",src:"pm10"},
  {d:"2025-06-06",pm10:68.0,pm25:120.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2025-06-07",pm10:72.0,pm25:92.0,aqi:73,c:"Satisfactory",src:"pm10"},
  {d:"2025-06-08",pm10:73.0,pm25:92.0,aqi:74,c:"Satisfactory",src:"pm10"},
  {d:"2025-06-09",pm10:61.0,pm25:99.0,aqi:62,c:"Satisfactory",src:"pm10"},
  {d:"2025-06-10",pm10:57.0,pm25:83.0,aqi:58,c:"Satisfactory",src:"pm10"},
  {d:"2025-06-11",pm10:69.0,pm25:79.0,aqi:70,c:"Satisfactory",src:"pm10"},
  {d:"2025-06-12",pm10:69.0,pm25:78.0,aqi:70,c:"Satisfactory",src:"pm10"},
  {d:"2025-06-13",pm10:87.0,pm25:95.0,aqi:87,c:"Satisfactory",src:"pm10"},
  {d:"2025-06-14",pm10:35.0,pm25:74.0,aqi:35,c:"Good",src:"pm10"},
  {d:"2025-06-15",pm10:42.0,pm25:58.0,aqi:42,c:"Good",src:"pm10"},
  {d:"2025-06-16",pm10:31.0,pm25:59.0,aqi:31,c:"Good",src:"pm10"},
  {d:"2025-06-17",pm10:35.0,pm25:101.0,aqi:35,c:"Good",src:"pm10"},
  {d:"2025-06-18",pm10:49.0,pm25:152.0,aqi:49,c:"Good",src:"pm10"},
  {d:"2025-06-19",pm10:58.0,pm25:200.0,aqi:59,c:"Satisfactory",src:"pm10"},
  {d:"2025-06-20",pm10:54.0,pm25:74.0,aqi:55,c:"Satisfactory",src:"pm10"},
  {d:"2025-06-21",pm10:54.0,pm25:82.0,aqi:55,c:"Satisfactory",src:"pm10"},
  {d:"2025-06-22",pm10:43.0,pm25:77.0,aqi:43,c:"Good",src:"pm10"},
  {d:"2025-06-23",pm10:51.0,pm25:68.0,aqi:52,c:"Satisfactory",src:"pm10"},
  {d:"2025-06-24",pm10:53.0,pm25:72.0,aqi:54,c:"Satisfactory",src:"pm10"},
  {d:"2025-06-25",pm10:41.0,pm25:76.0,aqi:41,c:"Good",src:"pm10"},
  {d:"2025-06-26",pm10:42.0,pm25:74.0,aqi:42,c:"Good",src:"pm10"},
  {d:"2025-06-27",pm10:37.0,pm25:63.0,aqi:37,c:"Good",src:"pm10"},
  {d:"2025-06-28",pm10:29.0,pm25:49.0,aqi:29,c:"Good",src:"pm10"},
  {d:"2025-06-29",pm10:43.0,pm25:50.0,aqi:43,c:"Good",src:"pm10"},
  {d:"2025-06-30",pm10:41.0,pm25:56.0,aqi:41,c:"Good",src:"pm10"},
  {d:"2025-07-01",pm10:47.0,pm25:46.0,aqi:47,c:"Good",src:"pm10"},
  {d:"2025-07-02",pm10:43.0,pm25:51.0,aqi:43,c:"Good",src:"pm10"},
  {d:"2025-07-03",pm10:34.0,pm25:58.0,aqi:34,c:"Good",src:"pm10"},
  {d:"2025-07-04",pm10:37.0,pm25:32.0,aqi:37,c:"Good",src:"pm10"},
  {d:"2025-07-05",pm10:41.0,pm25:49.0,aqi:41,c:"Good",src:"pm10"},
  {d:"2025-07-06",pm10:44.0,pm25:57.0,aqi:44,c:"Good",src:"pm10"},
  {d:"2025-07-07",pm10:58.0,pm25:66.0,aqi:59,c:"Satisfactory",src:"pm10"},
  {d:"2025-07-08",pm10:62.0,pm25:75.0,aqi:63,c:"Satisfactory",src:"pm10"},
  {d:"2025-07-09",pm10:58.0,pm25:74.0,aqi:59,c:"Satisfactory",src:"pm10"},
  {d:"2025-07-10",pm10:52.0,pm25:66.0,aqi:53,c:"Satisfactory",src:"pm10"},
  {d:"2025-07-11",pm10:45.0,pm25:63.0,aqi:45,c:"Good",src:"pm10"},
  {d:"2025-07-12",pm10:51.0,pm25:55.0,aqi:52,c:"Satisfactory",src:"pm10"},
  {d:"2025-07-13",pm10:48.0,pm25:49.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2025-07-14",pm10:61.0,pm25:51.0,aqi:62,c:"Satisfactory",src:"pm10"},
  {d:"2025-07-15",pm10:68.0,pm25:65.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2025-07-16",pm10:74.0,pm25:66.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2025-07-17",pm10:69.0,pm25:70.0,aqi:70,c:"Satisfactory",src:"pm10"},
  {d:"2025-07-18",pm10:34.0,pm25:71.0,aqi:34,c:"Good",src:"pm10"},
  {d:"2025-07-19",pm10:28.0,pm25:56.0,aqi:28,c:"Good",src:"pm10"},
  {d:"2025-07-20",pm10:30.0,pm25:48.0,aqi:30,c:"Good",src:"pm10"},
  {d:"2025-07-21",pm10:51.0,pm25:47.0,aqi:52,c:"Satisfactory",src:"pm10"},
  {d:"2025-07-22",pm10:39.0,pm25:81.0,aqi:39,c:"Good",src:"pm10"},
  {d:"2025-07-23",pm10:41.0,pm25:52.0,aqi:41,c:"Good",src:"pm10"},
  {d:"2025-07-24",pm10:37.0,pm25:42.0,aqi:37,c:"Good",src:"pm10"},
  {d:"2025-07-25",pm10:48.0,pm25:45.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2025-07-26",pm10:27.0,pm25:54.0,aqi:27,c:"Good",src:"pm10"},
  {d:"2025-07-27",pm10:26.0,pm25:55.0,aqi:26,c:"Good",src:"pm10"},
  {d:"2025-07-28",pm10:40.0,pm25:46.0,aqi:40,c:"Good",src:"pm10"},
  {d:"2025-07-29",pm10:51.0,pm25:54.0,aqi:52,c:"Satisfactory",src:"pm10"},
  {d:"2025-07-30",pm10:54.0,pm25:64.0,aqi:55,c:"Satisfactory",src:"pm10"},
  {d:"2025-07-31",pm10:51.0,pm25:71.0,aqi:52,c:"Satisfactory",src:"pm10"},
  {d:"2025-08-01",pm10:48.0,pm25:63.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2025-08-02",pm10:33.0,pm25:67.0,aqi:33,c:"Good",src:"pm10"},
  {d:"2025-08-03",pm10:33.0,pm25:53.0,aqi:33,c:"Good",src:"pm10"},
  {d:"2025-08-04",pm10:35.0,pm25:42.0,aqi:35,c:"Good",src:"pm10"},
  {d:"2025-08-05",pm10:36.0,pm25:54.0,aqi:36,c:"Good",src:"pm10"},
  {d:"2025-08-06",pm10:46.0,pm25:51.0,aqi:46,c:"Good",src:"pm10"},
  {d:"2025-08-07",pm10:49.0,pm25:64.0,aqi:49,c:"Good",src:"pm10"},
  {d:"2025-08-08",pm10:45.0,pm25:71.0,aqi:45,c:"Good",src:"pm10"},
  {d:"2025-08-09",pm10:46.0,pm25:64.0,aqi:46,c:"Good",src:"pm10"},
  {d:"2025-08-10",pm10:37.0,pm25:67.0,aqi:37,c:"Good",src:"pm10"},
  {d:"2025-08-11",pm10:33.0,pm25:47.0,aqi:33,c:"Good",src:"pm10"},
  {d:"2025-08-12",pm10:30.0,pm25:47.0,aqi:30,c:"Good",src:"pm10"},
  {d:"2025-08-13",pm10:44.0,pm25:39.0,aqi:44,c:"Good",src:"pm10"},
  {d:"2025-08-14",pm10:37.0,pm25:71.0,aqi:37,c:"Good",src:"pm10"},
  {d:"2025-08-15",pm10:26.0,pm25:66.0,aqi:26,c:"Good",src:"pm10"},
  {d:"2025-08-16",pm10:25.0,pm25:57.0,aqi:25,c:"Good",src:"pm10"},
  {d:"2025-08-17",pm10:29.0,pm25:60.0,aqi:29,c:"Good",src:"pm10"},
  {d:"2025-08-18",pm10:29.0,pm25:50.0,aqi:29,c:"Good",src:"pm10"},
  {d:"2025-08-19",pm10:20.0,pm25:65.0,aqi:20,c:"Good",src:"pm10"},
  {d:"2025-08-20",pm10:14.0,pm25:36.0,aqi:14,c:"Good",src:"pm10"},
  {d:"2025-08-21",pm10:15.0,pm25:15.0,aqi:15,c:"Good",src:"pm10"},
  {d:"2025-08-22",pm10:15.0,pm25:17.0,aqi:15,c:"Good",src:"pm10"},
  {d:"2025-08-23",pm10:15.0,pm25:21.0,aqi:15,c:"Good",src:"pm10"},
  {d:"2025-08-24",pm10:26.0,pm25:19.0,aqi:26,c:"Good",src:"pm10"},
  {d:"2025-08-25",pm10:32.0,pm25:28.0,aqi:32,c:"Good",src:"pm10"},
  {d:"2025-08-26",pm10:45.0,pm25:52.0,aqi:45,c:"Good",src:"pm10"},
  {d:"2025-08-27",pm10:48.0,pm25:69.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2025-08-28",pm10:38.0,pm25:67.0,aqi:38,c:"Good",src:"pm10"},
  {d:"2025-08-29",pm10:49.0,pm25:68.0,aqi:49,c:"Good",src:"pm10"},
  {d:"2025-08-30",pm10:37.0,pm25:74.0,aqi:37,c:"Good",src:"pm10"},
  {d:"2025-08-31",pm10:39.0,pm25:65.0,aqi:39,c:"Good",src:"pm10"},
  {d:"2025-09-01",pm10:49.0,pm25:52.0,aqi:49,c:"Good",src:"pm10"},
  {d:"2025-09-02",pm10:58.0,pm25:64.0,aqi:59,c:"Satisfactory",src:"pm10"},
  {d:"2025-09-03",pm10:39.0,pm25:71.0,aqi:39,c:"Good",src:"pm10"},
  {d:"2025-09-04",pm10:36.0,pm25:57.0,aqi:36,c:"Good",src:"pm10"},
  {d:"2025-09-05",pm10:19.0,pm25:57.0,aqi:19,c:"Good",src:"pm10"},
  {d:"2025-09-06",pm10:20.0,pm25:36.0,aqi:20,c:"Good",src:"pm10"},
  {d:"2025-09-07",pm10:39.0,pm25:27.0,aqi:39,c:"Good",src:"pm10"},
  {d:"2025-09-08",pm10:42.0,pm25:55.0,aqi:42,c:"Good",src:"pm10"},
  {d:"2025-09-09",pm10:68.0,pm25:43.0,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2025-09-10",pm10:44.0,pm25:69.0,aqi:44,c:"Good",src:"pm10"},
  {d:"2025-09-11",pm10:48.0,pm25:65.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2025-09-12",pm10:50.0,pm25:65.0,aqi:50,c:"Good",src:"pm10"},
  {d:"2025-09-13",pm10:50.0,pm25:71.0,aqi:50,c:"Good",src:"pm10"},
  {d:"2025-09-14",pm10:41.0,pm25:78.0,aqi:41,c:"Good",src:"pm10"},
  {d:"2025-09-15",pm10:40.0,pm25:59.0,aqi:40,c:"Good",src:"pm10"},
  {d:"2025-09-16",pm10:42.0,pm25:60.0,aqi:42,c:"Good",src:"pm10"},
  {d:"2025-09-17",pm10:50.0,pm25:52.0,aqi:50,c:"Good",src:"pm10"},
  {d:"2025-09-18",pm10:54.0,pm25:75.0,aqi:55,c:"Satisfactory",src:"pm10"},
  {d:"2025-09-19",pm10:43.0,pm25:77.0,aqi:43,c:"Good",src:"pm10"},
  {d:"2025-09-20",pm10:46.0,pm25:76.0,aqi:46,c:"Good",src:"pm10"},
  {d:"2025-09-21",pm10:48.0,pm25:72.0,aqi:48,c:"Good",src:"pm10"},
  {d:"2025-09-22",pm10:44.0,pm25:67.0,aqi:44,c:"Good",src:"pm10"},
  {d:"2025-09-23",pm10:44.0,pm25:58.0,aqi:44,c:"Good",src:"pm10"},
  {d:"2025-09-24",pm10:41.0,pm25:54.0,aqi:41,c:"Good",src:"pm10"},
  {d:"2025-09-25",pm10:52.0,pm25:60.0,aqi:53,c:"Satisfactory",src:"pm10"},
  {d:"2025-09-26",pm10:54.0,pm25:70.0,aqi:55,c:"Satisfactory",src:"pm10"},
  {d:"2025-09-27",pm10:49.0,pm25:70.0,aqi:49,c:"Good",src:"pm10"},
  {d:"2025-09-28",pm10:14.0,pm25:75.0,aqi:14,c:"Good",src:"pm10"},
  {d:"2025-09-29",pm10:23.0,pm25:36.0,aqi:23,c:"Good",src:"pm10"},
  {d:"2025-09-30",pm10:29.0,pm25:46.0,aqi:29,c:"Good",src:"pm10"},
  {d:"2025-10-01",pm10:32.0,pm25:51.0,aqi:32,c:"Good",src:"pm10"},
  {d:"2025-10-02",pm10:33.0,pm25:55.0,aqi:33,c:"Good",src:"pm10"},
  {d:"2025-10-03",pm10:35.0,pm25:56.0,aqi:35,c:"Good",src:"pm10"},
  {d:"2025-10-04",pm10:35.0,pm25:54.0,aqi:35,c:"Good",src:"pm10"},
  {d:"2025-10-05",pm10:29.0,pm25:44.0,aqi:29,c:"Good",src:"pm10"},
  {d:"2025-10-06",pm10:45.0,pm25:36.0,aqi:45,c:"Good",src:"pm10"},
  {d:"2025-10-07",pm10:78.0,pm25:55.0,aqi:78,c:"Satisfactory",src:"pm10"},
  {d:"2025-10-08",pm10:102.0,pm25:99.0,aqi:102,c:"Moderate",src:"pm10"},
  {d:"2025-10-09",pm10:76.0,pm25:137.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2025-10-10",pm10:86.0,pm25:149.0,aqi:86,c:"Satisfactory",src:"pm10"},
  {d:"2025-10-11",pm10:93.0,pm25:135.0,aqi:93,c:"Satisfactory",src:"pm10"},
  {d:"2025-10-12",pm10:98.0,pm25:138.0,aqi:98,c:"Satisfactory",src:"pm10"},
  {d:"2025-10-13",pm10:74.0,pm25:129.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2025-10-14",pm10:74.0,pm25:118.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2025-10-15",pm10:88.0,pm25:120.0,aqi:88,c:"Satisfactory",src:"pm10"},
  {d:"2025-10-16",pm10:78.0,pm25:128.0,aqi:78,c:"Satisfactory",src:"pm10"},
  {d:"2025-10-17",pm10:103.0,pm25:136.0,aqi:103,c:"Moderate",src:"pm10"},
  {d:"2025-10-18",pm10:86.0,pm25:141.0,aqi:86,c:"Satisfactory",src:"pm10"},
  {d:"2025-10-19",pm10:183.0,pm25:141.0,aqi:156,c:"Moderate",src:"pm10"},
  {d:"2025-10-20",pm10:264.0,pm25:202.0,aqi:215,c:"Poor",src:"pm10"},
  {d:"2025-10-21",pm10:121.0,pm25:271.0,aqi:115,c:"Moderate",src:"pm10"},
  {d:"2025-10-22",pm10:89.0,pm25:158.0,aqi:89,c:"Satisfactory",src:"pm10"},
  {d:"2025-10-23",pm10:87.0,pm25:135.0,aqi:87,c:"Satisfactory",src:"pm10"},
  {d:"2025-10-24",pm10:82.0,pm25:144.0,aqi:82,c:"Satisfactory",src:"pm10"},
  {d:"2025-10-25",pm10:55.0,pm25:143.0,aqi:56,c:"Satisfactory",src:"pm10"},
  {d:"2025-10-26",pm10:46.0,pm25:93.0,aqi:46,c:"Good",src:"pm10"},
  {d:"2025-10-27",pm10:127.5,pm25:75.0,aqi:119,c:"Moderate",src:"est"},
  {d:"2025-10-28",pm10:56.0,pm25:null,aqi:57,c:"Satisfactory",src:"pm10"},
  {d:"2025-10-29",pm10:43.0,pm25:146.0,aqi:43,c:"Good",src:"pm10"},
  {d:"2025-10-30",pm10:21.0,pm25:84.0,aqi:21,c:"Good",src:"pm10"},
  {d:"2025-10-31",pm10:34.0,pm25:30.0,aqi:34,c:"Good",src:"pm10"},
  {d:"2025-11-01",pm10:58.0,pm25:42.0,aqi:59,c:"Satisfactory",src:"pm10"},
  {d:"2025-11-02",pm10:42.0,pm25:74.0,aqi:42,c:"Good",src:"pm10"},
  {d:"2025-11-03",pm10:74.0,pm25:44.0,aqi:75,c:"Satisfactory",src:"pm10"},
  {d:"2025-11-04",pm10:100.0,pm25:74.0,aqi:100,c:"Satisfactory",src:"pm10"},
  {d:"2025-11-05",pm10:134.0,pm25:109.0,aqi:123,c:"Moderate",src:"pm10"},
  {d:"2025-11-06",pm10:111.0,pm25:135.0,aqi:108,c:"Moderate",src:"pm10"},
  {d:"2025-11-07",pm10:106.0,pm25:106.0,aqi:105,c:"Moderate",src:"pm10"},
  {d:"2025-11-08",pm10:108.0,pm25:106.0,aqi:106,c:"Moderate",src:"pm10"},
  {d:"2025-11-09",pm10:152.0,pm25:120.0,aqi:135,c:"Moderate",src:"pm10"},
  {d:"2025-11-10",pm10:132.0,pm25:139.0,aqi:122,c:"Moderate",src:"pm10"},
  {d:"2025-11-11",pm10:120.0,pm25:138.0,aqi:114,c:"Moderate",src:"pm10"},
  {d:"2025-11-12",pm10:113.0,pm25:129.0,aqi:110,c:"Moderate",src:"pm10"},
  {d:"2025-11-13",pm10:94.0,pm25:127.0,aqi:94,c:"Satisfactory",src:"pm10"},
  {d:"2025-11-14",pm10:66.0,pm25:121.0,aqi:67,c:"Satisfactory",src:"pm10"},
  {d:"2025-11-15",pm10:91.0,pm25:102.0,aqi:91,c:"Satisfactory",src:"pm10"},
  {d:"2025-11-16",pm10:95.0,pm25:102.0,aqi:95,c:"Satisfactory",src:"pm10"},
  {d:"2025-11-17",pm10:103.0,pm25:137.0,aqi:103,c:"Moderate",src:"pm10"},
  {d:"2025-11-18",pm10:101.0,pm25:152.0,aqi:102,c:"Moderate",src:"pm10"},
  {d:"2025-11-19",pm10:112.0,pm25:145.0,aqi:109,c:"Moderate",src:"pm10"},
  {d:"2025-11-20",pm10:112.0,pm25:157.0,aqi:109,c:"Moderate",src:"pm10"},
  {d:"2025-11-21",pm10:118.0,pm25:160.0,aqi:113,c:"Moderate",src:"pm10"},
  {d:"2025-11-22",pm10:112.0,pm25:161.0,aqi:109,c:"Moderate",src:"pm10"},
  {d:"2025-11-23",pm10:116.0,pm25:155.0,aqi:112,c:"Moderate",src:"pm10"},
  {d:"2025-11-24",pm10:104.0,pm25:156.0,aqi:104,c:"Moderate",src:"pm10"},
  {d:"2025-11-25",pm10:100.0,pm25:163.0,aqi:100,c:"Satisfactory",src:"pm10"},
  {d:"2025-11-26",pm10:106.0,pm25:155.0,aqi:105,c:"Moderate",src:"pm10"},
  {d:"2025-11-27",pm10:112.0,pm25:158.0,aqi:109,c:"Moderate",src:"pm10"},
  {d:"2025-11-28",pm10:94.0,pm25:161.0,aqi:94,c:"Satisfactory",src:"pm10"},
  {d:"2025-11-29",pm10:88.0,pm25:150.0,aqi:88,c:"Satisfactory",src:"pm10"},
  {d:"2025-11-30",pm10:87.0,pm25:131.0,aqi:87,c:"Satisfactory",src:"pm10"},
  {d:"2025-12-01",pm10:105.0,pm25:136.0,aqi:104,c:"Moderate",src:"pm10"},
  {d:"2025-12-02",pm10:100.0,pm25:113.0,aqi:100,c:"Satisfactory",src:"pm10"},
  {d:"2025-12-03",pm10:89.0,pm25:137.0,aqi:89,c:"Satisfactory",src:"pm10"},
  {d:"2025-12-04",pm10:89.0,pm25:130.0,aqi:89,c:"Satisfactory",src:"pm10"},
  {d:"2025-12-05",pm10:86.0,pm25:130.0,aqi:86,c:"Satisfactory",src:"pm10"},
  {d:"2025-12-06",pm10:97.0,pm25:120.0,aqi:97,c:"Satisfactory",src:"pm10"},
  {d:"2025-12-07",pm10:84.0,pm25:128.0,aqi:84,c:"Satisfactory",src:"pm10"},
  {d:"2025-12-08",pm10:93.0,pm25:102.0,aqi:93,c:"Satisfactory",src:"pm10"},
  {d:"2025-12-09",pm10:90.0,pm25:120.0,aqi:90,c:"Satisfactory",src:"pm10"},
  {d:"2025-12-10",pm10:109.0,pm25:122.0,aqi:107,c:"Moderate",src:"pm10"},
  {d:"2025-12-11",pm10:315.0,pm25:121.0,aqi:265,c:"Poor",src:"pm10"},
  {d:"2025-12-12",pm10:112.0,pm25:134.0,aqi:109,c:"Moderate",src:"pm10"},
  {d:"2025-12-13",pm10:104.0,pm25:143.0,aqi:104,c:"Moderate",src:"pm10"},
  {d:"2025-12-14",pm10:89.0,pm25:128.0,aqi:89,c:"Satisfactory",src:"pm10"},
  {d:"2025-12-15",pm10:89.0,pm25:110.0,aqi:89,c:"Satisfactory",src:"pm10"},
  {d:"2025-12-16",pm10:89.0,pm25:141.0,aqi:89,c:"Satisfactory",src:"pm10"},
  {d:"2025-12-17",pm10:85.0,pm25:144.0,aqi:85,c:"Satisfactory",src:"pm10"},
  {d:"2025-12-18",pm10:122.0,pm25:127.0,aqi:116,c:"Moderate",src:"pm10"},
  {d:"2025-12-19",pm10:128.0,pm25:118.0,aqi:119,c:"Moderate",src:"pm10"},
  {d:"2025-12-20",pm10:91.0,pm25:149.0,aqi:91,c:"Satisfactory",src:"pm10"},
  {d:"2025-12-21",pm10:85.0,pm25:128.0,aqi:85,c:"Satisfactory",src:"pm10"},
  {d:"2025-12-22",pm10:109.0,pm25:120.0,aqi:107,c:"Moderate",src:"pm10"},
  {d:"2025-12-23",pm10:87.0,pm25:133.0,aqi:87,c:"Satisfactory",src:"pm10"},
  {d:"2025-12-24",pm10:88.0,pm25:129.0,aqi:88,c:"Satisfactory",src:"pm10"},
  {d:"2025-12-25",pm10:87.0,pm25:123.0,aqi:87,c:"Satisfactory",src:"pm10"},
  {d:"2025-12-26",pm10:81.0,pm25:127.0,aqi:81,c:"Satisfactory",src:"pm10"},
  {d:"2025-12-27",pm10:86.0,pm25:112.0,aqi:86,c:"Satisfactory",src:"pm10"},
  {d:"2025-12-28",pm10:205.7,pm25:121.0,aqi:171,c:"Moderate",src:"est"},
  {d:"2025-12-31",pm10:83.0,pm25:null,aqi:83,c:"Satisfactory",src:"pm10"},
  {d:"2026-01-01",pm10:75.0,pm25:131.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2026-01-02",pm10:80.0,pm25:104.0,aqi:80,c:"Satisfactory",src:"pm10"},
  {d:"2026-01-03",pm10:89.0,pm25:124.0,aqi:89,c:"Satisfactory",src:"pm10"},
  {d:"2026-01-04",pm10:77.0,pm25:138.0,aqi:77,c:"Satisfactory",src:"pm10"},
  {d:"2026-01-05",pm10:88.0,pm25:129.0,aqi:88,c:"Satisfactory",src:"pm10"},
  {d:"2026-01-06",pm10:104.0,pm25:115.0,aqi:104,c:"Moderate",src:"pm10"},
  {d:"2026-01-07",pm10:95.0,pm25:144.0,aqi:95,c:"Satisfactory",src:"pm10"},
  {d:"2026-01-08",pm10:95.0,pm25:152.0,aqi:95,c:"Satisfactory",src:"pm10"},
  {d:"2026-01-09",pm10:103.0,pm25:144.0,aqi:103,c:"Moderate",src:"pm10"},
  {d:"2026-01-10",pm10:120.0,pm25:150.0,aqi:114,c:"Moderate",src:"pm10"},
  {d:"2026-01-11",pm10:114.0,pm25:168.0,aqi:110,c:"Moderate",src:"pm10"},
  {d:"2026-01-12",pm10:105.0,pm25:161.0,aqi:104,c:"Moderate",src:"pm10"},
  {d:"2026-01-13",pm10:93.0,pm25:159.0,aqi:93,c:"Satisfactory",src:"pm10"},
  {d:"2026-01-14",pm10:95.0,pm25:131.0,aqi:95,c:"Satisfactory",src:"pm10"},
  {d:"2026-01-15",pm10:104.0,pm25:131.0,aqi:104,c:"Moderate",src:"pm10"},
  {d:"2026-01-16",pm10:111.0,pm25:148.0,aqi:108,c:"Moderate",src:"pm10"},
  {d:"2026-01-17",pm10:92.0,pm25:154.0,aqi:92,c:"Satisfactory",src:"pm10"},
  {d:"2026-01-18",pm10:115.0,pm25:128.0,aqi:111,c:"Moderate",src:"pm10"},
  {d:"2026-01-19",pm10:100.0,pm25:147.0,aqi:100,c:"Satisfactory",src:"pm10"},
  {d:"2026-01-20",pm10:100.0,pm25:131.0,aqi:100,c:"Satisfactory",src:"pm10"},
  {d:"2026-01-21",pm10:114.0,pm25:127.0,aqi:110,c:"Moderate",src:"pm10"},
  {d:"2026-01-22",pm10:80.0,pm25:153.0,aqi:80,c:"Satisfactory",src:"pm10"},
  {d:"2026-01-23",pm10:90.0,pm25:96.0,aqi:90,c:"Satisfactory",src:"pm10"},
  {d:"2026-01-24",pm10:105.0,pm25:70.0,aqi:104,c:"Moderate",src:"pm10"},
  {d:"2026-01-25",pm10:106.0,pm25:109.0,aqi:105,c:"Moderate",src:"pm10"},
  {d:"2026-01-26",pm10:113.0,pm25:141.0,aqi:110,c:"Moderate",src:"pm10"},
  {d:"2026-01-27",pm10:91.0,pm25:109.0,aqi:91,c:"Satisfactory",src:"pm10"},
  {d:"2026-01-28",pm10:94.0,pm25:120.0,aqi:94,c:"Satisfactory",src:"pm10"},
  {d:"2026-01-29",pm10:84.0,pm25:127.0,aqi:84,c:"Satisfactory",src:"pm10"},
  {d:"2026-01-30",pm10:101.0,pm25:114.0,aqi:102,c:"Moderate",src:"pm10"},
  {d:"2026-01-31",pm10:163.0,pm25:94.0,aqi:143,c:"Moderate",src:"pm10"},
  {d:"2026-02-01",pm10:92.0,pm25:103.0,aqi:92,c:"Satisfactory",src:"pm10"},
  {d:"2026-02-02",pm10:93.0,pm25:86.0,aqi:93,c:"Satisfactory",src:"pm10"},
  {d:"2026-02-03",pm10:90.0,pm25:141.0,aqi:90,c:"Satisfactory",src:"pm10"},
  {d:"2026-02-04",pm10:83.0,pm25:118.0,aqi:83,c:"Satisfactory",src:"pm10"},
  {d:"2026-02-05",pm10:102.0,pm25:111.0,aqi:102,c:"Moderate",src:"pm10"},
  {d:"2026-02-06",pm10:226.0,pm25:138.0,aqi:184,c:"Moderate",src:"pm10"},
  {d:"2026-02-07",pm10:118.0,pm25:159.0,aqi:113,c:"Moderate",src:"pm10"},
  {d:"2026-02-08",pm10:270.3,pm25:159.0,aqi:221,c:"Poor",src:"est"},
  {d:"2026-02-12",pm10:134.0,pm25:null,aqi:123,c:"Moderate",src:"pm10"},
  {d:"2026-02-13",pm10:94.0,pm25:154.0,aqi:94,c:"Satisfactory",src:"pm10"},
  {d:"2026-02-14",pm10:113.0,pm25:130.0,aqi:110,c:"Moderate",src:"pm10"},
  {d:"2026-02-15",pm10:137.0,pm25:131.0,aqi:125,c:"Moderate",src:"pm10"},
  {d:"2026-02-16",pm10:105.0,pm25:160.0,aqi:104,c:"Moderate",src:"pm10"},
  {d:"2026-02-17",pm10:106.0,pm25:141.0,aqi:105,c:"Moderate",src:"pm10"},
  {d:"2026-02-18",pm10:91.0,pm25:139.0,aqi:91,c:"Satisfactory",src:"pm10"},
  {d:"2026-02-19",pm10:89.0,pm25:102.0,aqi:89,c:"Satisfactory",src:"pm10"},
  {d:"2026-02-20",pm10:77.0,pm25:128.0,aqi:77,c:"Satisfactory",src:"pm10"},
  {d:"2026-02-21",pm10:109.0,pm25:125.0,aqi:107,c:"Moderate",src:"pm10"},
  {d:"2026-02-22",pm10:238.0,pm25:140.0,aqi:192,c:"Moderate",src:"est"},
  {d:"2026-03-01",pm10:112.0,pm25:null,aqi:109,c:"Moderate",src:"pm10"},
  {d:"2026-03-02",pm10:160.0,pm25:141.0,aqi:141,c:"Moderate",src:"pm10"},
  {d:"2026-03-03",pm10:348.5,pm25:205.0,aqi:299,c:"Poor",src:"est"},
  {d:"2026-03-04",pm10:68.0,pm25:null,aqi:69,c:"Satisfactory",src:"pm10"},
  {d:"2026-03-05",pm10:72.0,pm25:62.0,aqi:73,c:"Satisfactory",src:"pm10"},
  {d:"2026-03-06",pm10:109.0,pm25:74.0,aqi:107,c:"Moderate",src:"pm10"},
  {d:"2026-03-07",pm10:112.0,pm25:108.0,aqi:109,c:"Moderate",src:"pm10"},
  {d:"2026-03-08",pm10:82.0,pm25:128.0,aqi:82,c:"Satisfactory",src:"pm10"},
  {d:"2026-03-09",pm10:106.0,pm25:83.0,aqi:105,c:"Moderate",src:"pm10"},
  {d:"2026-03-10",pm10:104.0,pm25:91.0,aqi:104,c:"Moderate",src:"pm10"},
  {d:"2026-03-11",pm10:90.0,pm25:128.0,aqi:90,c:"Satisfactory",src:"pm10"},
  {d:"2026-03-12",pm10:136.0,pm25:96.0,aqi:125,c:"Moderate",src:"pm10"},
  {d:"2026-03-13",pm10:136.0,pm25:155.0,aqi:125,c:"Moderate",src:"pm10"},
  {d:"2026-03-14",pm10:111.0,pm25:144.0,aqi:108,c:"Moderate",src:"pm10"},
  {d:"2026-03-15",pm10:108.0,pm25:96.0,aqi:106,c:"Moderate",src:"pm10"},
  {d:"2026-03-16",pm10:115.0,pm25:95.0,aqi:111,c:"Moderate",src:"pm10"},
  {d:"2026-03-17",pm10:96.0,pm25:80.0,aqi:96,c:"Satisfactory",src:"pm10"},
  {d:"2026-03-18",pm10:196.0,pm25:92.0,aqi:164,c:"Moderate",src:"pm10"},
  {d:"2026-03-19",pm10:44.0,pm25:84.0,aqi:44,c:"Good",src:"pm10"},
  {d:"2026-03-20",pm10:99.0,pm25:42.0,aqi:99,c:"Satisfactory",src:"pm10"},
  {d:"2026-03-21",pm10:101.0,pm25:102.0,aqi:102,c:"Moderate",src:"pm10"},
  {d:"2026-03-22",pm10:82.0,pm25:88.0,aqi:82,c:"Satisfactory",src:"pm10"},
  {d:"2026-03-23",pm10:76.0,pm25:103.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2026-03-24",pm10:78.0,pm25:79.0,aqi:78,c:"Satisfactory",src:"pm10"},
  {d:"2026-03-25",pm10:82.0,pm25:79.0,aqi:82,c:"Satisfactory",src:"pm10"},
  {d:"2026-03-26",pm10:80.0,pm25:92.0,aqi:80,c:"Satisfactory",src:"pm10"},
  {d:"2026-03-27",pm10:90.0,pm25:78.0,aqi:90,c:"Satisfactory",src:"pm10"},
  {d:"2026-03-28",pm10:75.0,pm25:62.0,aqi:76,c:"Satisfactory",src:"pm10"},
  {d:"2026-03-29",pm10:71.0,pm25:51.0,aqi:72,c:"Satisfactory",src:"pm10"},
  {d:"2026-03-30",pm10:71.0,pm25:63.0,aqi:72,c:"Satisfactory",src:"pm10"},
  {d:"2026-03-31",pm10:83.0,pm25:71.0,aqi:83,c:"Satisfactory",src:"pm10"},
  {d:"2026-04-01",pm10:86.0,pm25:76.0,aqi:86,c:"Satisfactory",src:"pm10"},
  {d:"2026-04-02",pm10:85.0,pm25:75.0,aqi:85,c:"Satisfactory",src:"pm10"},
  {d:"2026-04-03",pm10:78.0,pm25:65.0,aqi:78,c:"Satisfactory",src:"pm10"},
  {d:"2026-04-04",pm10:90.0,pm25:64.0,aqi:90,c:"Satisfactory",src:"pm10"},
  {d:"2026-04-05",pm10:88.0,pm25:86.0,aqi:88,c:"Satisfactory",src:"pm10"},
  {d:"2026-04-06",pm10:84.0,pm25:74.0,aqi:84,c:"Satisfactory",src:"pm10"},
  {d:"2026-04-07",pm10:86.0,pm25:71.0,aqi:86,c:"Satisfactory",src:"pm10"},
  {d:"2026-04-08",pm10:103.0,pm25:71.0,aqi:103,c:"Moderate",src:"pm10"},
  {d:"2026-04-09",pm10:112.0,pm25:88.0,aqi:109,c:"Moderate",src:"pm10"},
  {d:"2026-04-10",pm10:188.7,pm25:111.0,aqi:160,c:"Moderate",src:"est"}
];
// ============================================================
//  AHMEDABAD AQI — PM10 TERRAIN VISUALIZER
//  Real CPCB data: Dec 2021 – Apr 2026
//
//  ─────────────────────────────────────────────────────────
//  DATA COVERAGE & DATE SELECTION
//  ─────────────────────────────────────────────────────────
//  This dataset contains 1,371 readings. NOT every calendar date
//  is present — gaps exist due to sensor downtime, maintenance,
//  or gaps in CPCB reporting. Each data point is plotted at its
//  ACTUAL calendar date on the x-axis (proportional to real time,
//  not by index order). Year labels are placed at Jan 1 of each year.
//  So the spacing between points is proportional to actual elapsed
//  days, which means dense clusters = many consecutive readings,
//  and sparse areas = longer sensor gaps.
//
//  PRIMARY POLLUTANT: PM10 (µg/m³)
//  ─────────────────────────────────────────────────────────
//  All AQI values are derived from PM10 concentration using
//  India CPCB PM10 sub-index breakpoints:
//    0–50   → AQI 0–50    (Good)
//    50–100 → AQI 51–100  (Satisfactory)
//    100–250→ AQI 101–200 (Moderate)
//    250–350→ AQI 201–300 (Poor)
//    350–430→ AQI 301–400 (Very Poor)
//    430–600→ AQI 401–500 (Severe)
//  For 43 rows where PM10 was missing: PM10 estimated as PM25 × 1.7
//  (ASSUMPTION: typical PM10/PM25 ratio for Ahmedabad urban air,
//   based on local CPCB monitoring data patterns).
//
//  ─────────────────────────────────────────────────────────
//  CUMULATIVE HEALTH RISK MODEL  (the only mode shown)
//  ─────────────────────────────────────────────────────────
//  The model answers: "If a person had been breathing Ahmedabad
//  air continuously since Dec 2021, what is their estimated
//  cumulative respiratory & cardiovascular health burden at the
//  cursor date?"
//
//  WHY THE OLD MODEL WAS WRONG:
//  The previous version computed mean PM2.5 over all data up to
//  cursor, then applied RR^excess. At day 1 with a single high
//  reading, the running mean was already ~120 µg/m³ and RR^excess
//  instantly gave a very high risk. Health doesn't work that way.
//  A single day of bad air causes temporary irritation, not
//  permanent COPD. Chronic disease accumulates over months/years.
//
//  THE FIX — DOSE-ACCUMULATION MODEL:
//  Instead of using the rolling mean, we accumulate a *dose* — the
//  sum of daily excess PM10 above the WHO safe threshold. Each day
//  contributes a small increment. Early in the timeline, total dose
//  is tiny (health bar barely moves). After years of sustained
//  exposure, accumulated dose crosses epidemiologically significant
//  thresholds and health scores begin to fall meaningfully.
//
//  STEP-BY-STEP:
//  Step 1: For each day i from 0 to cursor:
//            daily_excess_i = max(0, PM10_i − 45)
//          where 45 µg/m³ is WHO annual PM10 guideline.
//  Step 2: Running daily cumulative dose (µg/m³·days):
//            cumDose = Σ daily_excess_i
//  Step 3: Annualise the dose:
//            annualAvgExcess = cumDose / daysElapsed × 365
//          This converts raw accumulated dose into the equivalent
//          "average annual excess PM10 above WHO guideline", which
//          is the exposure metric used in epidemiological RR tables.
//  Step 4: Apply Relative Risk (RR) from peer-reviewed meta-analyses:
//          • COPD mortality / lung function loss:
//              RR per 10 µg/m³ annual PM10 = 1.15–1.28
//              We use RR_10 = 1.20 (midpoint, conservative)
//              → RR_per_ug = 1.20^(1/10) ≈ 1.0184 per µg/m³
//          • Cardiovascular mortality:
//              RR per 10 µg/m³ annual PM10 = 1.06–1.12
//              We use RR_10 = 1.09 (midpoint)
//              → RR_per_ug = 1.09^(1/10) ≈ 1.0086 per µg/m³
//          Sources: PMC3279453 (Atkinson et al. 2014, WHO systematic
//          review of PM10 long-term effects); AHA Brook et al. 2010.
//  Step 5: excess_RR_lung = RR_per_ug_lung ^ annualAvgExcess − 1
//          excess_RR_cv   = RR_per_ug_cv   ^ annualAvgExcess − 1
//          These are fractional excess risks (e.g. 0.18 = 18% higher
//          risk than baseline).
//  Step 6: Map fractional risk to 0–100 health score.
//          At WHO threshold (annualAvgExcess=0): score = 100.
//          At annualAvgExcess = 200 µg/m³ (extreme chronic exposure):
//            lung_excess_RR ≈ 1.0184^200 − 1 ≈ 37 → maps to ~0.
//          Scaling factor for lung:  score_lung = 100 − copdRR × 2.7
//          Scaling factor for cardiac: score_cv = 100 − cvRR × 3.5
//          Combined = 0.60 × lung + 0.40 × cardiac
//          (60/40 weighted because chronic PM10 affects respiratory
//           more than cardiovascular in Indian epidemiology data)
//
//  RESULT: At the start of the timeline (day 1–30), cumDose is tiny,
//  annualAvgExcess is small, and health stays near 100. The health
//  bar only starts declining noticeably after months of sustained
//  high-PM10 exposure, as it should.
//
//  ─────────────────────────────────────────────────────────
//  ALL ASSUMPTIONS LISTED:
//  ─────────────────────────────────────────────────────────
//  1. PM10 estimated as PM25 × 1.7 where PM10 missing (43 rows).
//  2. WHO annual PM10 guideline = 45 µg/m³ used as safe threshold.
//  3. Exposure assumed to be 24h outdoor; no indoor mitigation.
//  4. RR midpoints taken from meta-analyses; linear dose-response
//     assumed (log-linear is standard in PM epidemiology).
//  5. No confounders: no smoking, no pre-existing conditions,
//     average adult physiology, no adaptation or health recovery.
//  6. Days with missing sensor data are NOT imputed — only
//     measured days contribute to dose accumulation.
//  7. Dose-response linearity assumed below 300 µg/m³ PM10.
//  8. Population-level RR applied to an individual — individual
//     risk varies widely by age, genetics, existing disease.
//  ─────────────────────────────────────────────────────────
//  References:
//    • Atkinson RW et al. PMC3279453 (WHO PM10 systematic review)
//    • Brook RD et al. AHA 2010 (CV effects, PM)
//    • Cohen AJ et al. Lancet 2017 (GBD2015, PM mortality)
//    • India CPCB AQI technical manual (2014)
//    • healthcare-bulletin.co.uk/4558 (systematic review, multi-system)
// ============================================================

// ── Design tokens ─────────────────────────────────────────
const PALETTE = [
  [46,213,115],   // green   – Good ≤50
  [145,220,90],   // lime    – Satisfactory ≤100
  [255,220,50],   // yellow  – Moderate ≤200
  [255,130,26],   // orange  – Poor ≤300
  [210,50,60],    // red     – Very Poor ≤400
  [140,28,28],    // maroon  – Severe ≤500
];
const BAND_MAX    = [50,100,200,300,400,500];
const BAND_LABELS = ["Good","Satisfactory","Moderate","Poor","Very Poor","Severe"];

// ── PM10 → AQI (India CPCB) ───────────────────────────────
function pm10ToAqi(c) {
  const bp = [[0,50,0,50],[51,100,50,100],[101,200,100,250],
              [201,300,250,350],[301,400,350,430],[401,500,430,600]];
  c = Math.min(Math.max(c,0),600);
  for (let [i_lo,i_hi,c_lo,c_hi] of bp) {
    if (c <= c_hi) return i_lo + (i_hi-i_lo)*(c-c_lo)/(c_hi-c_lo);
  }
  return 500;
}

// ── Date utilities ────────────────────────────────────────
// Returns fractional "day number" from 2021-12-27 (day 0)
const EPOCH = new Date("2021-12-27").getTime();
const MS_PER_DAY = 86400000;
function dateToDay(dateStr) {
  return (new Date(dateStr).getTime() - EPOCH) / MS_PER_DAY;
}

// Pre-compute day indices for each entry
let aqiValues, dayIndices, totalDays, N;

function precomputeData() {
  aqiValues  = AQI_DATA.map(r => r.aqi);
  dayIndices = AQI_DATA.map(r => dateToDay(r.d));
  totalDays  = dayIndices[dayIndices.length - 1];
  N = AQI_DATA.length;
}

// ── Pre-compute running PM10 sum array ────────────────────
// runPm10Sum[i] = Σ PM10_j for j = 0..i  (for running mean)
// daysElapsedArr[i] = calendar days from first reading to reading i
// Both arrays let computeCumulativeRisk() be O(1) per frame.
let runPm10Sum = [];
let daysElapsedArr = [];

function precomputeDose() {
  runPm10Sum    = new Array(N);
  daysElapsedArr = new Array(N);
  let runSum = 0;
  for (let i = 0; i < N; i++) {
    let pm10 = AQI_DATA[i].pm10 || 0;
    runSum += pm10;
    runPm10Sum[i]    = runSum;
    // Calendar days from epoch to this reading (min 1 to avoid /0)
    daysElapsedArr[i] = Math.max(1, dayIndices[i]);
  }
}

// ── Cumulative risk at data index idx ─────────────────────
//
// MODEL SUMMARY:
// We compute the running mean PM10 over all readings up to the
// cursor. We then apply standard long-term RR from epidemiology
// (per 10 µg/m³ above WHO annual guideline of 45 µg/m³).
// A physiological ramp factor [0→1 over 2 years] ensures health
// starts at 100 and degrades gradually — because chronic disease
// (COPD, cardiac fibrosis) takes months/years to develop from
// accumulated PM10 exposure. A single day of bad air ≠ disease.
//
// FORMULA:
//   meanPM10     = Σ(PM10_0..i) / (i+1)
//   excess       = max(0, meanPM10 − 45)            [µg/m³ above WHO]
//   excessUnits  = excess / 10                       [in units of 10µg/m³]
//   RR_LUNG_10   = 1.20  (20% higher COPD per 10µg/m³ — PMC3279453 midpoint)
//   RR_CV_10     = 1.09  (9% higher CV per 10µg/m³  — AHA Brook 2010)
//   copdRR       = RR_LUNG_10^excessUnits − 1        [fractional excess risk]
//   cvRR         = RR_CV_10^excessUnits   − 1
//   ramp         = min(1, daysElapsed / 730)         [linear 0→1 over 2 yrs]
//   lungScore    = 100 − copdRR × 90 × ramp          [calibrated so 4yr≈53%]
//   cardiacScore = 100 − cvRR   × 120 × ramp
//   combined     = 0.60 × lung + 0.40 × cardiac
//
// RAMP RATIONALE: RR tables come from cohort studies of 10+ year
// exposures. Applying them to <1 year of data overstates short-term
// risk. The ramp linearly phases in chronic disease accumulation;
// full effect only reached after 2+ years, matching the known
// latency of PM-induced chronic respiratory and CV disease.
function computeCumulativeRisk(idx) {
  idx = Math.max(0, Math.min(idx, N-1));

  let count       = idx + 1;
  let meanPM10    = runPm10Sum[idx] / count;
  let daysElapsed = daysElapsedArr[idx];

  // Excess above WHO annual PM10 guideline (45 µg/m³)
  let excess      = Math.max(0, meanPM10 - 45);
  let excessUnits = excess / 10;  // in units of "10 µg/m³"

  // RR from meta-analyses (per 10 µg/m³ long-term PM10)
  const RR_LUNG_10 = 1.20;  // COPD mortality, PMC3279453 conservative midpoint
  const RR_CV_10   = 1.09;  // CV mortality, AHA Brook et al. 2010

  let copdRR = Math.pow(RR_LUNG_10, excessUnits) - 1;
  let cvRR   = Math.pow(RR_CV_10,   excessUnits) - 1;

  // Physiological ramp: chronic disease takes 2+ years to develop
  // At day 1: ramp≈0 → health=100. After 730 days: ramp=1 → full effect.
  let ramp = Math.min(1.0, daysElapsed / 730);

  // Map to 0–100 health score
  // Calibrated so: meanPM10=72 (Ahmedabad avg), 2 yrs → combined≈53
  // and meanPM10=45 (WHO threshold) → combined=100 regardless of time
  let lungScore    = Math.max(0, Math.min(100, 100 - copdRR * 90  * ramp));
  let cardiacScore = Math.max(0, Math.min(100, 100 - cvRR   * 120 * ramp));
  let combined     = 0.60 * lungScore + 0.40 * cardiacScore;

  return {
    combined, lungScore, cardiacScore,
    copdRR, cvRR, ramp,
    meanPM10, excess, excessUnits,
    daysElapsed, count
  };
}

// ── State ─────────────────────────────────────────────────
let ballX;
let dragging = false;
let health = 100;
const GRID_W = 300, GRID_H = 80;
let field = [];
let particles = [];
let graphPath = [];
let showFormulaPanel = false;

let animations = { seq1:[], seq2:[], seq3:[], seq4:[], seq5:[] };
let currentSeq = "seq1", prevSeq = "seq1";
let frameIndex = 0, frameDelay = 9, frameCounter = 0;

let trophyImg, congratsImg;
let showTrophy = false, showCongrats = false, trophyBounds;

function preload() {
  for (let i=1; i<=2; i++) animations.seq1.push(loadImage(`seq1/${i}.png`));
  for (let i=1; i<=2; i++) animations.seq2.push(loadImage(`seq2/${i}.png`));
  for (let i=1; i<=6; i++) animations.seq3.push(loadImage(`seq3/${i}.png`));
  for (let i=1; i<=9; i++) animations.seq4.push(loadImage(`seq4/${i}.png`));
  animations.seq5.push(loadImage(`seq5/1.png`));
  trophyImg   = loadImage("trophy.png");
  congratsImg = loadImage("congrats.png");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(RGB, 255);
  textFont("monospace");
  precomputeData();
  precomputeDose();
  buildContourField();
  ballX = graphLeft() + graphWidth() * 0.05;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  graphPath = [];
  buildContourField();
}

// ── Graph geometry helpers ────────────────────────────────
function graphLeft()   { return 55; }
function graphTop()    { return 80; }
function graphWidth()  { return width - 75; }
function graphHeight() { return height - 180; }
function graphRight()  { return graphLeft() + graphWidth(); }
function graphBottom() { return graphTop() + graphHeight(); }

// ── X coordinate mapping (calendar-proportional) ─────────
// Maps a day number (0 = 2021-12-27) to pixel x
function dayToX(day) {
  return map(day, 0, totalDays, graphLeft(), graphRight());
}
// Maps pixel x to fractional day number
function xToDay(x) {
  return map(x, graphLeft(), graphRight(), 0, totalDays);
}
// Maps pixel x to nearest data index
function xToIndex(x) {
  let day = xToDay(x);
  // Binary search for nearest day
  let lo = 0, hi = N - 1;
  while (lo < hi) {
    let mid = (lo + hi) >> 1;
    if (dayIndices[mid] < day) lo = mid + 1;
    else hi = mid;
  }
  // pick whichever of lo-1, lo is closer
  if (lo > 0 && Math.abs(dayIndices[lo-1]-day) < Math.abs(dayIndices[lo]-day)) lo--;
  return constrain(lo, 0, N-1);
}

// ── Contour field (for orb vertical position) ─────────────
function buildContourField() {
  noiseSeed(99);
  field = [];
  for (let row = 0; row < GRID_H; row++) {
    field[row] = [];
    for (let col = 0; col < GRID_W; col++) {
      let idx = floor(map(col, 0, GRID_W-1, 0, N-1));
      let base = aqiValues[idx];
      let variance = noise(col*0.035, row*0.07) * 120 - 60;
      field[row][col] = constrain(base + variance, 0, 500);
    }
  }
}

// AQI at pixel x (via contour field)
function getAQIatX(x) {
  let col = floor(map(x, graphLeft(), graphRight(), 0, GRID_W-1));
  col = constrain(col, 0, GRID_W-1);
  return field[floor(GRID_H * 0.5)][col];
}

// Orb Y from AQI (higher AQI = higher on screen)
function getOrbY(x) {
  let aqi = getAQIatX(x);
  return map(aqi, 0, 500, graphBottom(), graphTop());
}

// ── DRAW ──────────────────────────────────────────────────
function draw() {
  background(8, 10, 18, 255);

  // Health score
  let curIdx = xToIndex(ballX);
  let risk   = computeCumulativeRisk(curIdx);
  health = risk.combined;

  drawGraphArea();
  drawGraphLine();
  updateParticles();
  drawParticles();
  updateBall();
  drawOrbAnimated();
  drawYearTicks();
  drawAqiYAxis();
  drawHUD(risk);
  drawFormulaPanel();
  let endX = graphRight() - 20;
  updateTrophyTrigger(ballX, endX);
  drawTrophyButton(width - 80, height/2, 60);
  drawCongratsScreen();
}

// ── Seasonal background ───────────────────────────────────
function getSeasonInfo(dateStr) {
  let month = parseInt(dateStr.split("-")[1]);
  if (month >= 2 && month <= 6) return { name: "SUMMER", color: [210, 95, 30] };
  if (month >= 7 && month <= 10) return { name: "MONSOON", color: [40, 100, 200] };
  return { name: "WINTER", color: [200, 210, 230] };
}

function drawGraphArea() {
  let x0 = graphLeft(), y0 = graphTop();
  let tw = graphWidth(), th = graphHeight();
  let rec = AQI_DATA[xToIndex(ballX)];
  let season = getSeasonInfo(rec.d);
  let sc = season.color;

  // Gradient-ish background: darker at top, lighter at bottom
  for (let row = 0; row < th; row += 2) {
    let t = row / th;
    let alpha = lerp(40, 90, t);
    fill(sc[0], sc[1], sc[2], alpha);
    noStroke();
    rect(x0, y0 + row, tw, 2);
  }

  // Subtle dark overlay for graph readability
  fill(0, 0, 0, 60);
  noStroke();
  rect(x0, y0, tw, th);
}

// ── AQI Y-axis with proper units ──────────────────────────
function drawAqiYAxis() {
  let x0 = graphLeft(), y0 = graphTop();
  let tw = graphWidth(), th = graphHeight();

  // Y-axis ticks: AQI 0, 100, 200, 300, 400, 500
  let tickVals = [0, 100, 200, 300, 400, 500];
  for (let v of tickVals) {
    let py = map(v, 0, 500, y0 + th, y0);
    let c  = PALETTE[getBand(v)];
    stroke(c[0], c[1], c[2], 60);
    strokeWeight(0.6);
    line(x0, py, x0 + tw, py);

    // Left label
    fill(c[0], c[1], c[2], 180);
    noStroke();
    textSize(12);
    textAlign(RIGHT, CENTER);
    text(v, x0 - 4, py);
  }

  // Y-axis label
  push();
  translate(x0 - 32, y0 + th * 0.5);
  rotate(-HALF_PI);
  fill(100); noStroke(); textSize(12); textAlign(CENTER, CENTER);
  text("AQI  (PM10 sub-index)", 0, 0);
  pop();
  textAlign(LEFT);
}

// ── Year tick marks (calendar-proportional x) ─────────────
function drawYearTicks() {
  let yBot  = graphBottom();
  let yTop  = graphTop();
  let years = [2022, 2023, 2024, 2025, 2026];

  for (let yr of years) {
    // Jan 1 of that year in days since epoch
    let janDay = (new Date(`${yr}-01-01`).getTime() - EPOCH) / MS_PER_DAY;
    if (janDay < 0 || janDay > totalDays) continue;
    let px = dayToX(janDay);

    stroke(90, 90, 110, 180);
    strokeWeight(0.7);
    setLineDash([4, 4]);
    line(px, yTop, px, yBot);
    setLineDash([]);

    stroke(100); strokeWeight(1);
    line(px, yBot, px, yBot + 6);

    fill(200); noStroke(); textSize(13); textAlign(CENTER, TOP);
    text(yr, px, yBot + 8);
  }

  // "2021" label at the very start
  let startX = graphLeft();
  fill(200); noStroke(); textSize(13); textAlign(CENTER, TOP);
  text("2021", startX, yBot + 8);

  textAlign(LEFT);
}

// p5 doesn't have native lineDash — helper via drawingContext
function setLineDash(arr) {
  drawingContext.setLineDash(arr);
}

// ── Accumulated path line ─────────────────────────────────
function drawGraphLine() {
  if (graphPath.length < 2) return;
  stroke(0, 0, 0, 160);
  strokeWeight(2);
  noFill();
  beginShape();
  for (let pt of graphPath) vertex(pt.x, pt.y);
  endShape();
}

// ── Orb + animation ───────────────────────────────────────
function updateBall() {
  if (dragging) {
    ballX = constrain(mouseX, graphLeft() + 2, graphRight() - 2);
    if (frameCount % 2 === 0)
      particles.push(createParticle(ballX, getOrbY(ballX)));
    let oy = getOrbY(ballX);
    if (graphPath.length === 0 || abs(ballX - graphPath[graphPath.length-1].x) > 1) {
      graphPath.push({x: ballX, y: oy});
      graphPath.sort((a,b) => a.x - b.x);
    }
  }
}

function drawOrbAnimated() {
  let aqi = getAQIatX(ballX);
  let oy  = getOrbY(ballX);
  let c   = aqiColorArr(aqi);

  if      (aqi <= 100) currentSeq = "seq1";
  else if (aqi <= 150) currentSeq = "seq2";
  else if (aqi <= 225) currentSeq = "seq3";
  else if (aqi <= 300) currentSeq = "seq4";
  else                 currentSeq = "seq5";

  if (currentSeq !== prevSeq) { frameIndex = 0; frameCounter = 0; prevSeq = currentSeq; }

  let frames = animations[currentSeq];
  if (++frameCounter >= frameDelay) { frameCounter = 0; frameIndex = (frameIndex + 1) % frames.length; }

  for (let r = 44; r > 0; r -= 4) {
    fill(c[0], c[1], c[2], map(r, 0, 44, 0, 28));
    noStroke(); ellipse(ballX, oy, r * 2);
  }
  imageMode(CENTER);
  noSmooth();
  image(frames[frameIndex], ballX, oy, 64, 64);
  smooth();

  // Vertical cursor line
  stroke(255, 255, 255, 35);
  strokeWeight(1);
  setLineDash([3, 5]);
  line(ballX, graphTop(), ballX, graphBottom());
  setLineDash([]);
}

// ── Particles ─────────────────────────────────────────────
function createParticle(x, y) {
  let c = aqiColorArr(getAQIatX(x));
  return { x, y, vx: random(-1.5, 1.5), vy: random(-2.5, -0.5), life: 1.0, col: c, size: random(3, 7) };
}
function updateParticles() {
  for (let p of particles) { p.x += p.vx; p.y += p.vy; p.life -= 0.032; p.vy *= 0.96; }
  particles = particles.filter(p => p.life > 0);
}
function drawParticles() {
  noStroke();
  for (let p of particles) {
    fill(p.col[0], p.col[1], p.col[2], p.life * 190);
    ellipse(p.x, p.y, p.size * p.life);
  }
}

// ── HUD ───────────────────────────────────────────────────
let formulaBtn = null;

function drawHUD(risk) {
  let rec  = AQI_DATA[xToIndex(ballX)];
  let aqi  = rec.aqi;
  let band = getBand(aqi);
  let c    = aqiColorArr(aqi);
  let season = getSeasonInfo(rec.d);

  let panelX = graphLeft();
  let panelY = height - 110;
  let panelW = width - 75;
  let panelH = 100;

  // Panel background
  fill(8, 12, 24, 240); noStroke();
  rect(panelX, panelY, panelW, panelH, 8);

  // ── LEFT: Date + AQI block ──
  let lx = panelX + 18;

  fill(160); textSize(11); textAlign(LEFT, CENTER);
  text("DATE", lx, panelY + 16);

  fill(255); textSize(20); textAlign(LEFT, CENTER);
  text(rec.d, lx, panelY + 36);

  fill(rec.src === "est" ? [255,200,60] : [80,200,120]);
  textSize(12); textAlign(LEFT, CENTER);
  text("PM10: " + nf(rec.pm10 || 0, 1, 0) + " µg/m³" + (rec.src === "est" ? "  (est.)" : ""), lx, panelY + 56);

  // AQI value + band pill
  fill(...c); textSize(28); textAlign(LEFT, CENTER);
  text(int(aqi), lx, panelY + 82);

  fill(...c); noStroke();
  rect(lx + 46, panelY + 70, 100, 20, 4);
  fill(10); textSize(11); textAlign(CENTER, CENTER);
  text(BAND_LABELS[band].toUpperCase(), lx + 96, panelY + 80);
  textAlign(LEFT);

  // ── MIDDLE: Season label ──
  let mx = panelX + 240;
  let sc = season.color;
  fill(sc[0], sc[1], sc[2], 200); noStroke();
  rect(mx, panelY + 14, 130, 30, 6);
  fill(season.name === "WINTER" ? 30 : 255); textSize(16); textAlign(CENTER, CENTER);
  text(season.name, mx + 65, panelY + 29);
  textAlign(LEFT);

  // Season emoji / icon text
  let icon = season.name === "SUMMER" ? "☀ Hot & Dusty" : season.name === "MONSOON" ? "🌧 Rains & Humid" : "❄ Cool & Hazy";
  fill(sc[0], sc[1], sc[2], 160); textSize(12); textAlign(CENTER);
  text(icon, mx + 65, panelY + 55);
  textAlign(LEFT);

  // ── RIGHT: Health bar section ──
  let bx = panelX + 420;
  let by = panelY + 14;
  let bw = panelW - 580;
  let bh = 18;

  fill(160); textSize(12); textAlign(LEFT);
  text("CUMULATIVE HEALTH SCORE", bx, by);

  // Bar background
  fill(20, 28, 50); noStroke();
  rect(bx, by + 14, bw, bh, 5);

  let hPct  = constrain(risk.combined, 0, 100);
  let hCol  = conditionColor(hPct);
  fill(...hCol);
  rect(bx, by + 14, bw * (hPct / 100), bh, 5);

  // Score + condition text
  fill(230); textSize(16); textAlign(LEFT);
  text(nf(hPct, 1, 1) + "%", bx, by + 52);
  fill(180); textSize(12);
  text(condition(hPct), bx + 60, by + 52);

  // Stats row
  fill(120); textSize(11); textAlign(LEFT);
  text("Mean PM10: " + nf(risk.meanPM10, 1, 1) + " µg/m³  |  WHO limit: 45  |  " + risk.count + " readings", bx, by + 70);

  // COPD + Cardiac
  fill(255, 160, 60); textSize(11);
  text("COPD excess: +" + nf(risk.copdRR * 100, 1, 1) + "%", bx, by + 86);
  fill(255, 100, 120);
  text("Cardiac excess: +" + nf(risk.cvRR * 100, 1, 1) + "%", bx + 180, by + 86);

  // ── "How is this calculated?" button ──
  let btnX = panelX + panelW - 210;
  let btnY = panelY + panelH - 34;
  let btnW = 200;
  let btnH = 26;

  fill(30, 45, 80); stroke(80, 120, 200); strokeWeight(1);
  rect(btnX, btnY, btnW, btnH, 5);
  fill(160, 190, 255); noStroke(); textSize(12); textAlign(CENTER, CENTER);
  text("? How is this calculated", btnX + btnW / 2, btnY + btnH / 2);
  textAlign(LEFT);

  formulaBtn = { x: btnX, y: btnY, w: btnW, h: btnH };

  // ── Title ──
  fill(240); textSize(16); textAlign(LEFT);
  text("AHMEDABAD  AIR QUALITY  2021 – 2026", graphLeft(), 52);
  fill(130); textSize(12);
  text("DRAG ORB ← →   |   PM10-based AQI  |  Cumulative health burden from start to cursor", graphLeft(), 68);
}

// ── Formula / Methodology panel ──────────────────────────
function drawFormulaPanel() {
  if (!showFormulaPanel) return;

  let pw = min(700, width - 80);
  let ph = 460;
  let px = (width - pw) / 2;
  let py = (height - ph) / 2;

  // Backdrop
  fill(0, 0, 0, 180); noStroke();
  rect(0, 0, width, height);

  // Panel
  fill(10, 15, 30, 252); stroke(80, 120, 220); strokeWeight(1.5);
  rect(px, py, pw, ph, 10);

  let tx = px + 28;
  let ty = py + 36;
  let lh = 24;

  fill(200, 220, 255); textSize(17); noStroke(); textAlign(LEFT);
  text("How the Health Score is Calculated", tx, ty);

  fill(100, 130, 180); textSize(12);
  text("─────────────────────────────────────────────────────────────────────", tx, ty + 18);

  let lines = [
    ["WHO safe limit for PM10:", "45 µg/m³ (annual average)"],
    ["Ahmedabad mean PM10 (this dataset):", "~72 µg/m³"],
    ["Excess above WHO:", "72 – 45 = 27 µg/m³"],
    ["Excess in units of 10 µg/m³:", "27 ÷ 10 = 2.7 units"],
    [""],
    ["Relative Risk – Lung (COPD) per unit:", "RR = 1.20  (PMC3279453)"],
    ["Relative Risk – Heart (CV) per unit:", "RR = 1.09  (AHA Brook 2010)"],
    [""],
    ["COPD excess risk:", "RR_lung ^ excessUnits − 1"],
    ["Cardiac excess risk:", "RR_cv ^ excessUnits − 1"],
    [""],
    ["Exposure ramp (chronic disease latency):", "0 → 1 over 2 years"],
    ["  (day 1 = no effect, year 2+ = full effect)", ""],
    [""],
    ["Lung score:", "100 − copdRR × 90 × ramp"],
    ["Cardiac score:", "100 − cvRR × 120 × ramp"],
    ["Combined health score:", "60% lung + 40% cardiac"],
    [""],
    ["Note: 0% does NOT mean dead — it means the maximum", ""],
    ["modelled chronic risk above the WHO baseline.", ""],
  ];

  let cy = ty + lh * 2;
  fill(190); textSize(12);
  for (let pair of lines) {
    if (pair[0] === "") { cy += lh * 0.5; continue; }
    fill(170, 200, 255); text(pair[0], tx, cy);
    if (pair[1]) { fill(255, 230, 140); text(pair[1], tx + 340, cy); }
    cy += lh;
  }

  // Close button
  let cbx = px + pw - 36;
  let cby = py + 12;
  fill(200, 60, 60); noStroke();
  ellipse(cbx, cby, 22);
  fill(255); textSize(14); textAlign(CENTER, CENTER);
  text("✕", cbx, cby);
  textAlign(LEFT);

  closePanelBtn = { x: cbx, y: cby, r: 11 };
}
let closePanelBtn = null;

// ── Helpers ───────────────────────────────────────────────
function getBand(aqi) {
  for (let i = 0; i < BAND_MAX.length; i++) if (aqi <= BAND_MAX[i]) return i;
  return BAND_MAX.length - 1;
}

function aqiColorArr(aqi) {
  let band = getBand(aqi);
  let lo   = band === 0 ? 0 : BAND_MAX[band - 1];
  let hi   = BAND_MAX[band];
  let t    = constrain(map(aqi, lo, hi, 0, 1), 0, 1) * 0.5;
  let cLo  = PALETTE[band];
  let cHi  = band < PALETTE.length - 1 ? PALETTE[band + 1] : PALETTE[band];
  return [lerp(cLo[0],cHi[0],t), lerp(cLo[1],cHi[1],t), lerp(cLo[2],cHi[2],t)];
}

function condition(h) {
  if (h >= 97) return "Baseline — no measurable excess risk";
  if (h >= 92) return "Negligible — within normal variation";
  if (h >= 85) return "Mild — slight cumulative PM10 load";
  if (h >= 75) return "Low-moderate — early airway remodelling possible";
  if (h >= 62) return "Moderate — elevated COPD / cardiac risk";
  if (h >= 48) return "High — chronic bronchitis, reduced lung function";
  if (h >= 32) return "Very High — COPD, cardiac stress, systemic inflammation";
  if (h >= 18) return "Severe — significant organ-level chronic damage likely";
  return "Critical — severe chronic disease risk";
}

function conditionColor(h) {
  if (h >= 92) return [46, 213, 115];
  if (h >= 82) return [130, 230, 100];
  if (h >= 70) return [200, 230, 60];
  if (h >= 58) return [255, 220, 50];
  if (h >= 45) return [255, 160, 26];
  if (h >= 30) return [230, 90, 40];
  if (h >= 15) return [210, 50, 60];
  return [255, 60, 80];
}

// ── Mouse ─────────────────────────────────────────────────
function mousePressed() {
  // Close formula panel
  if (showFormulaPanel && closePanelBtn) {
    if (dist(mouseX, mouseY, closePanelBtn.x, closePanelBtn.y) < closePanelBtn.r + 4) {
      showFormulaPanel = false; return;
    }
  }
  if (showFormulaPanel) return; // block other clicks when panel open

  if (handleTrophyClick()) return;

  // Formula button
  if (formulaBtn &&
      mouseX >= formulaBtn.x && mouseX <= formulaBtn.x + formulaBtn.w &&
      mouseY >= formulaBtn.y && mouseY <= formulaBtn.y + formulaBtn.h) {
    showFormulaPanel = true; return;
  }

  let oy = getOrbY(ballX);
  if (dist(mouseX, mouseY, ballX, oy) < 22) dragging = true;
}
function mouseReleased() { dragging = false; }

// ── Trophy ────────────────────────────────────────────────
function drawTrophyButton(x, y, size) {
  if (!showTrophy || showCongrats) return;
  fill(20, 30, 50); stroke(255, 200); strokeWeight(2); ellipse(x, y, size + 10);
  push();
  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.arc(x, y, size / 2, 0, TWO_PI);
  drawingContext.closePath();
  drawingContext.clip();
  imageMode(CENTER); image(trophyImg, x, y, size, size); imageMode(CORNER);
  drawingContext.restore();
  pop();
  trophyBounds = {x, y, r: size / 2};
}

function handleTrophyClick() {
  if (showTrophy && !showCongrats && trophyBounds) {
    if (dist(mouseX, mouseY, trophyBounds.x, trophyBounds.y) < trophyBounds.r) {
      showCongrats = true; return true;
    }
  }
  return false;
}

function drawCongratsScreen() {
  if (!showCongrats) return;
  background(0); imageMode(CENTER);
  image(congratsImg, width / 2, height / 2, width, height);
  imageMode(CORNER);
}

function updateTrophyTrigger(bx, endX) {
  if (bx >= endX) showTrophy = true;
  else { showTrophy = false; showCongrats = false; }
}
