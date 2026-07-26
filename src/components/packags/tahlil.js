function TahlilJT(jahat, tabaghe) {
    switch (true) {
        case jahat === "شمالی" && tabaghe < 2:
            return "نورگیری تنها از سمت جنوب و ضعیف‌تر از به دلیل حیاط جلویی و نبود پنجره عقب ، تهویه ضعیف‌تر";

        case jahat === "شمالی" && tabaghe >= 2:
            return "دید وسیع تر از جهت جنوب، نور جنوبی قوی‌تر ،اما باز هم فقط از یک سمت نور می‌گیرند. تهویه و روشنایی قابل قبول اما کمتر از قطعات جنوبی .(";

        case jahat === "جنوبی" && tabaghe < 2:
            return "نورگیری دوطرفه (معبر + حیاط)، تهویه مؤثر ،محبوبیت بالا در فرهنگ بومی";

        case jahat === "جنوبی" && tabaghe >= 2:
            return "نورگیری دوطرفه (معبر + حیاط)، تهویه مؤثر،دید وسیع، روشنایی زیاد تمام روز، محبوبیت بالا در فرهنگ بومی";

        case jahat === "شرقی" && tabaghe < 2:
            return "نور خوب در صبح، نور کمتر و خنکی هوا در عصرها، در زمستان گرمای صبحگاهی مطلوبه.";

        case jahat === "شرقی" && tabaghe >= 2:
            return "نور خوب در صبح، نور کمتر و خنکی هوا در عصرها، در زمستان گرمای صبحگاهی مطلوبه. ";

        case jahat === "غربی" && tabaghe < 2:
            return "نور محدود صبح ، گرمای شدید عصر. بسیار گرم در تابستان و در زمستان مطلوب";

        case jahat === "غربی" && tabaghe >= 2:
            return "";

        case jahat === "دونبش" && tabaghe < 2:
            return "نورگیری و تهویه از دو جهت، طراحی منعطف، ارزش‌گذاری بالا";

        case jahat === "دونبش" && tabaghe >= 2:
            return "نورگیری و تهویه از دو جهت، طراحی منعطف،دید وسیع و ارزش‌گذاری بالا";

        default:
            return "شرایط نامشخص";
    }
}

function TahlilBR(bar) {
    switch (true) {
        case bar < 6:
            return 'طراحی دشوار، مناسب تجمیع با قطعه‌های فرعی، فاقد ارزش تجاری مستقل';
        case bar >= 6 && bar < 11:
            return "مناسب ساخت مسکونی متعارف، پتانسیل تجاری محدود در خیابان‌های پرتردد";

        case bar >= 11 && bar < 16:
            return "ایده‌آل برای مسکونی با کیفیت بالا، طراحی باز و مناسب، دارای ارزش تجاری در بیشتر معابر";
        case bar > 16:
            return 'گزینه ممتاز برای پروژه‌های خاص و تجاری ، بیشترین ارزش در بازار';

        default:
            return 'شرایط نامشخص';
    }
}


function TahlilJN(jens){
    switch (true) {
        default:
            return 'شرایط نامشخص';
    }
}


function TahlilMK(malekiyat){
    switch (true) {
        default:
            return 'شرایط نامشخص';
    }
}


export default { TahlilJT, TahlilBR, TahlilJN, TahlilMK };