const data = {
    ua: {
        questionDay: "Введіть номер дня неділі від 1 до 7",
        errorLang: "Неправильний вибір мови!",
        errorDay: "Неправильний номер дня!",
        days: {
            1: "Понеділок",
            2: "Вівторок",
            3: "Середа",
            4: "Четвер",
            5: "П’ятниця",
            6: "Субота",
            7: "Неділя"
        }
    },

    en: {
        questionDay: "Enter the day number of the week (from 1 to 7)",
        errorLang: "Incorrect language selection!",
        errorDay: "Incorrect day number!",
        days: {
            1: "Monday",
            2: "Tuesday",
            3: "Wednesday",
            4: "Thursday",
            5: "Friday",
            6: "Saturday",
            7: "Sunday"
        }
    }
};

let lang;

while (true) {
    lang = prompt('Виберіть мову "ua" або "en"')
        .toLowerCase();

    if (lang === "ua" || lang === "en") {
        break;
    }

    alert(data.ua.errorLang);
}

let day;

while (true) {
    day = Number(prompt(data[lang].questionDay));

    if (day >= 1 && day <= 7) {
        break;
    }

    alert(data[lang].errorDay);
}

alert(data[lang].days[day]);