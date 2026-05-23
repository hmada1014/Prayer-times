const prayerCountries = [
  {
    country: "Saudi Arabia",
    countryAr: "السعودية",
    countryCode: "SA",
    method: 4,
    school: 0,
    iso8601: false,

    cities: [
      {
        city: "Jeddah",
        cityAr: "جدة",
        timezone: "Asia/Riyadh",
        latitude: 21.5433,
        longitude: 39.1728,
      },
      {
        city: "Riyadh",
        cityAr: "الرياض",
        timezone: "Asia/Riyadh",
        latitude: 24.7136,
        longitude: 46.6753,
      },
      {
        city: "Makkah",
        cityAr: "مكة",
        timezone: "Asia/Riyadh",
        latitude: 21.3891,
        longitude: 39.8579,
      },
      {
        city: "Madinah",
        cityAr: "المدينة المنورة",
        timezone: "Asia/Riyadh",
        latitude: 24.5247,
        longitude: 39.5692,
      },
    ],
  },

  {
    country: "United Arab Emirates",
    countryAr: "الإمارات",
    countryCode: "AE",
    method: 4,
    school: 0,
    iso8601: false,

    cities: [
      {
        city: "Dubai",
        cityAr: "دبي",
        timezone: "Asia/Dubai",
        latitude: 25.2048,
        longitude: 55.2708,
      },
      {
        city: "Abu Dhabi",
        cityAr: "أبو ظبي",
        timezone: "Asia/Dubai",
        latitude: 24.4539,
        longitude: 54.3773,
      },
      {
        city: "Sharjah",
        cityAr: "الشارقة",
        timezone: "Asia/Dubai",
        latitude: 25.3463,
        longitude: 55.4209,
      },
    ],
  },

  {
    country: "Egypt",
    countryAr: "مصر",
    countryCode: "EG",
    method: 5,
    school: 0,
    iso8601: false,

    cities: [
      {
        city: "Cairo",
        cityAr: "القاهرة",
        timezone: "Africa/Cairo",
        latitude: 30.0444,
        longitude: 31.2357,
      },
      {
        city: "Alexandria",
        cityAr: "الإسكندرية",
        timezone: "Africa/Cairo",
        latitude: 31.2001,
        longitude: 29.9187,
      },
      {
        city: "Giza",
        cityAr: "الجيزة",
        timezone: "Africa/Cairo",
        latitude: 30.0131,
        longitude: 31.2089,
      },
    ],
  },

  {
    country: "Iraq",
    countryAr: "العراق",
    countryCode: "IQ",
    method: 3,
    school: 0,
    iso8601: false,

    cities: [
      {
        city: "Baghdad",
        cityAr: "بغداد",
        timezone: "Asia/Baghdad",
        latitude: 33.3152,
        longitude: 44.3661,
      },
      {
        city: "Basra",
        cityAr: "البصرة",
        timezone: "Asia/Baghdad",
        latitude: 30.5085,
        longitude: 47.7835,
      },
      {
        city: "Mosul",
        cityAr: "الموصل",
        timezone: "Asia/Baghdad",
        latitude: 36.3456,
        longitude: 43.1575,
      },
    ],
  },

  {
    country: "Qatar",
    countryAr: "قطر",
    countryCode: "QA",
    method: 8,
    school: 0,
    iso8601: false,

    cities: [
      {
        city: "Doha",
        cityAr: "الدوحة",
        timezone: "Asia/Qatar",
        latitude: 25.2854,
        longitude: 51.531,
      },
    ],
  },

  {
    country: "Kuwait",
    countryAr: "الكويت",
    countryCode: "KW",
    method: 9,
    school: 0,
    iso8601: false,

    cities: [
      {
        city: "Kuwait City",
        cityAr: "مدينة الكويت",
        timezone: "Asia/Kuwait",
        latitude: 29.3759,
        longitude: 47.9774,
      },
    ],
  },

  {
    country: "Turkey",
    countryAr: "تركيا",
    countryCode: "TR",
    method: 13,
    school: 0,
    iso8601: false,

    cities: [
      {
        city: "Istanbul",
        cityAr: "إسطنبول",
        timezone: "Europe/Istanbul",
        latitude: 41.0082,
        longitude: 28.9784,
      },
      {
        city: "Ankara",
        cityAr: "أنقرة",
        timezone: "Europe/Istanbul",
        latitude: 39.9334,
        longitude: 32.8597,
      },
    ],
  },

  {
    country: "United Kingdom",
    countryAr: "المملكة المتحدة",
    countryCode: "GB",
    method: 3,
    school: 0,
    iso8601: false,

    cities: [
      {
        city: "London",
        cityAr: "لندن",
        timezone: "Europe/London",
        latitude: 51.5072,
        longitude: -0.1276,
      },
      {
        city: "Manchester",
        cityAr: "مانشستر",
        timezone: "Europe/London",
        latitude: 53.4808,
        longitude: -2.2426,
      },
    ],
  },

  {
    country: "United States",
    countryAr: "الولايات المتحدة",
    countryCode: "US",
    method: 2,
    school: 0,
    iso8601: false,

    cities: [
      {
        city: "New York",
        cityAr: "نيويورك",
        timezone: "America/New_York",
        latitude: 40.7128,
        longitude: -74.006,
      },
      {
        city: "Los Angeles",
        cityAr: "لوس أنجلوس",
        timezone: "America/Los_Angeles",
        latitude: 34.0522,
        longitude: -118.2437,
      },
    ],
  },

  {
    country: "Japan",
    countryAr: "اليابان",
    countryCode: "JP",
    method: 2,
    school: 0,
    iso8601: false,

    cities: [
      {
        city: "Tokyo",
        cityAr: "طوكيو",
        timezone: "Asia/Tokyo",
        latitude: 35.6762,
        longitude: 139.6503,
      },
      {
        city: "Osaka",
        cityAr: "أوساكا",
        timezone: "Asia/Tokyo",
        latitude: 34.6937,
        longitude: 135.5023,
      },
    ],
  },
];
const citiesAR = prayerCountries.flatMap((country) =>
  country.cities.map((c) => c.cityAr),
);
const cities = prayerCountries.flatMap((country) =>
  country.cities.map((c) => c.city),
);

const citySelector = document.getElementById("citySelect");

function populateCityDropdown() {
  return new Promise((resolve, reject) => {
    let optionsHTML = "";
    const minLength = Math.min(cities.length, citiesAR.length);
    for (let i = 0; i < minLength; i++) {
      const optionItem = `<option  value="${cities[i]}">${citiesAR[i]}</option>`;
      optionsHTML += optionItem;
    }
    citySelector.innerHTML = optionsHTML;

    if (optionsHTML !== "") {
      resolve();
    } else {
      reject();
    }
  });
}
function fetchPrayerTimes(city, country, method, school, timezone) {
  return axios
    .get(
      "https://api.aladhan.com/v1/timingsByCity?city=&country=&method=&school=&timezonestring=&iso8601=false",
      {
        params: {
          city: city,
          country: country,
          method: method,
          school: school,
          timezonestring: timezone,
        },
      },
    )
    .then((response) => {
      return response.data;
    })
    .catch((error) => {
      throw new Error(error);
    });
}
function findCityData(cityName) {
  for (const country of prayerCountries) {
    const matchedCity = country.cities.find(
      (c) => c.city.toLowerCase() === cityName.toLowerCase(),
    );

    if (matchedCity) {
      return {
        countryName: country.country,
        countryArName: country.countryAr,
        countryCode: country.countryCode,
        method: country.method,
        school: country.school,
        city: matchedCity.city,
        cityAr: matchedCity.cityAr,
        timezone: matchedCity.timezone,
        latitude: matchedCity.latitude,
        longitude: matchedCity.longitude,
      };
    }
  }

  return undefined;
}
function loadPrayerTimes(selectedCity) {
  new Promise((resolve, reject) => {
    let cityData = findCityData(selectedCity);
    if (cityData) {
      resolve(cityData);
    } else {
      reject("no country found");
    }
  })
    .then((cityData) => {
      startCityClock(cityData.timezone);
      return fetchPrayerTimes(
        cityData.city,
        cityData.countryName,
        cityData.method,
        cityData.school,
        cityData.timezone,
      );
    })
    .then((prayerData) => {
      renderNextPrayer(prayerData.data.timings, prayerData.data.meta.timezone);
      renderPrayerTimes(prayerData);
      UpdateDate(prayerData);
    })
    .catch((error) => {
      console.log(error);
    });
}
function renderPrayerTimes(prayerData) {
  const timings = prayerData.data.timings;
  const prayerCardsHTML = ` <article class="prayer-card">
          <div class="prayer-name">الفجر</div>
          <div class="prayer-time" id="fajrTime">${convertTo12Hour(timings.Fajr)}</div>
         <!-- <div class="prayer-status">الوقت الحالي</div>-->
        </article>

        <article class="prayer-card">
          <div class="prayer-name">الشروق</div>
          <div class="prayer-time" id="sunriseTime">${convertTo12Hour(timings.Sunrise)}</div>
          <!--<div class="prayer-status">القادم</div>-->
        </article>

        <article class="prayer-card">
          <div class="prayer-name">الظهر</div>
          <div class="prayer-time" id="dhuhrTime">${convertTo12Hour(timings.Dhuhr)}</div>
          <!--<div class="prayer-status">في 7 ساعات</div>-->
        </article>

        <article class="prayer-card">
          <div class="prayer-name">العصر</div>
          <div class="prayer-time" id="asrTime">${convertTo12Hour(timings.Asr)}</div>
          <!--<div class="prayer-status">في 18 ساعة</div>-->
        </article>

        <article class="prayer-card">
          <div class="prayer-name">المغرب</div>
          <div class="prayer-time" id="maghribTime">${convertTo12Hour(timings.Maghrib)}</div>
          <!--<div class="prayer-status">في 14 ساعة</div>-->
        </article>

        <article class="prayer-card">
          <div class="prayer-name">العشاء</div>
          <div class="prayer-time" id="ishaTime">${convertTo12Hour(timings.Isha)}</div>
         <!--<div class="prayer-status">في 16 ساعة</div>-->
        </article>`;

  document.getElementById("prayersGrid").innerHTML = prayerCardsHTML;
}
function convertTo12Hour(time24) {
  if (time24 === "") {
    return;
  }
  let [hours, minutes] = time24.split(":").map(Number);
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
  return `${hours}:${String(minutes).padStart(2, "0")} ${ampm}`;
}
populateCityDropdown()
  .then(() => {
    const select = document.getElementById("citySelect");
    select.addEventListener("change", function (e) {
      loadPrayerTimes(e.currentTarget.value);
    });
  })
  .catch((error) => {
    console.error(Error(error));
  });

function UpdateDate(CurrentDate) {
  const hijri = CurrentDate.data.date.hijri;
  const gregorian = CurrentDate.data.date.gregorian;
  document.getElementById("hijriDate_Format").innerHTML =
    `${hijri.date.replaceAll("-", "/")}`;
  document.getElementById("hijriDate").innerHTML =
    `${hijri.weekday.ar} ${hijri.month.ar}`;
  document.getElementById("gregorianDate_Format").innerHTML =
    `${gregorian.date.replaceAll("-", "/")}`;
  document.getElementById("gregorianDate").innerHTML =
    `${gregorian.weekday.en} ${gregorian.month.en}`;
}

function getCurrentCityTime(timezone) {
  return new Date().toLocaleTimeString("en-US", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
}

let clockInterval;

function startCityClock(timezone) {
  clearInterval(clockInterval); // يوقف السابق عند تغيير المدينة

  clockInterval = setInterval(() => {
    document.getElementById("currentTime").textContent =
      getCurrentCityTime(timezone);
  }, 0);
}

function getNextPrayer(timings, timezone) {
  const prayers = [
    { name: "الفجر", time: timings.Fajr },
    { name: "الشروق", time: timings.Sunrise },
    { name: "الظهر", time: timings.Dhuhr },
    { name: "العصر", time: timings.Asr },
    { name: "المغرب", time: timings.Maghrib },
    { name: "العشاء", time: timings.Isha },
  ];

  const now = new Date().toLocaleTimeString("en-US", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const nextPrayer = prayers.find((prayer) => {
    const prayerTime = prayer.time.split(" ")[0]; // تنظيف الوقت
    return prayerTime > now;
  });

  return nextPrayer || prayers[0]; // إذا انتهت كل الصلوات يرجع الفجر
}

function renderNextPrayer(timings, timezone) {
  const nextPrayer = getNextPrayer(timings, timezone);

  const prayerCardsHTML = `
          <div class="info-item">
            <div class="info-item-label">الصلاة القادمة</div>
            <div class="info-item-value">${nextPrayer.name} - ${convertTo12Hour(nextPrayer.time)}</div>
          </div>`;

  document.querySelector(".info-grid").innerHTML = prayerCardsHTML;
}

window.onload = function () {
  loadPrayerTimes("jeddah");
};

function slectedTheme(ele, theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

const scrollUp = document.getElementById("scrollTop");
let progressLine = document.querySelector(".progressLine");
let height =  document.documentElement.scrollHeight - document.documentElement.clientHeight - 27;

window.addEventListener("scroll", () => {
  let scrollTop = document.documentElement.scrollTop;
  progressLine.style.width = `${(scrollTop / height) * 100}%`;
});

window.onscroll = function () {
  this.scrollY >= 200
    ? (scrollUp.style.display = "block")
    : (scrollUp.style.display = "none");
};

scrollUp.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};
