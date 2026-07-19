/* wkr.js */
/*--------------------------------------------------------------------------------*/
// npm install uglify-js -g
// uglifyjs wkr.js -c -m -o wkr.min.js
/*--------------------------------------------------------------------------------*/
const TH_MONTH = [
    'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
    'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม',
];
const TH_MONTH_SHORT = [
    'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
    'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.',
];
/*--------------------------------------------------------------------------------*/
const thaiDate = (date, type = 0) => {
    if (typeof date == 'string' && date.indexOf('0000-00-00') >= 0) {
        return '';
    }

    if (typeof date == 'string') {
        date = date.trim();
        date = date.replace(' ', 'T');
    }

    let dt = new Date(date);
    let yy = dt.getFullYear() + 543;
    let mm = String(dt.getMonth() + 1).padStart(2, '0');
    let dd = String(dt.getDate()).padStart(2, '0');
    let H = String(dt.getHours()).padStart(2, '0');
    let M = String(dt.getMinutes()).padStart(2, '0');

    // 01/01/2500
    if (type == 0) return `${dd}/${mm}/${yy}`;
    // 01/01/2500 00:00
    if (type == 1) return `${dd}/${mm}/${yy} ${H}:${M}`;

    // 01 มกราคม 2500
    if (type == 10) return `${dd} ${TH_MONTH[Number(mm) - 1]} ${yy}`;
    // 01 ม.ค. 65
    if (type == 11) return `${dd} ${TH_MONTH_SHORT[Number(mm) - 1]} ${String(yy).slice(-2)}`;
    // 01 มกราคม 2500 เวลา 00:00 น.
    if (type == 12) return `${dd} ${TH_MONTH[Number(mm) - 1]} ${yy} เวลา ${H}:${M} น.`;
    // 01 ม.ค. 65 00:00
    if (type == 13) return `${dd} ${TH_MONTH_SHORT[Number(mm) - 1]} ${String(yy).slice(-2)} ${H}:${M}`;

    // มกราคม 2500
    if (type == 20) return `${TH_MONTH[Number(mm) - 1]} ${yy}`;
    // ม.ค. 2500
    if (type == 21) return `${TH_MONTH_SHORT[Number(mm) - 1]} ${yy}`;

    return '';
};
/*--------------------------------------------------------------------------------*/
const toDbDate = (date) => {
    if ((!date) || (date.indexOf('0000-00-00') >= 0)) {
        return '';
    }
    let dt = new Date(date);
    let yy = dt.getFullYear() - 543;
    let mm = String(dt.getMonth() + 1).padStart(2, '0');
    let dd = String(dt.getDate()).padStart(2, '0');
    return `${yy}-${mm}-${dd}`;
};
/*--------------------------------------------------------------------------------*/
const toThaiDate = (date) => {
    if ((!date) || (date.indexOf('0000-00-00') >= 0)) {
        return '';
    }
    let dt = new Date(date);
    let yy = dt.getFullYear() + 543;
    let mm = String(dt.getMonth() + 1).padStart(2, '0');
    let dd = String(dt.getDate()).padStart(2, '0');
    return `${yy}-${mm}-${dd}`;
};
/*--------------------------------------------------------------------------------*/
const todayDate = (type = 'en') => {
    let dt = new Date();
    let yy = dt.getFullYear();
    let mm = String(dt.getMonth() + 1).padStart(2, '0');
    let dd = String(dt.getDate()).padStart(2, '0');
    if (type == 'en') return `${yy}-${mm}-${dd}`;
    if (type == 'th') return `${yy + 543}-${mm}-${dd}`;
    return '';
};
/*--------------------------------------------------------------------------------*/
const isToday = (date) => {
    let today = todayDate();
    let dt = new Date(date);
    let compare = dt.getFullYear();
    compare += '-' + String(dt.getMonth() + 1).padStart(2, '0');
    compare += '-' + String(dt.getDate()).padStart(2, '0');
    if (today == compare) return true;
    return false;
};
/*--------------------------------------------------------------------------------*/
const winPopup = (width, height, name, url) => {
    let pleft = (screen.width - width) / 2;
    let ptop = (screen.height - height) / 2;
    return window.open(url, name, `width=${width}, height=${height}, left=${pleft}, top=${ptop}`);
};
/*--------------------------------------------------------------------------------*/
const strCheck = (str) => {
    let out = String(str);
    out = out.replaceAll("'", "\\'");
    out = out.replaceAll('"', '\\"');
    out = out.trim();
    return out;
};
/*--------------------------------------------------------------------------------*/
const zeroFill = (num, char) => {
    let n = Number(num);
    let c = char ? char : '';
    if (n > 0) return n;
    else return c;
};
/*--------------------------------------------------------------------------------*/
const strFormat = (value, pattern) => {
    let i = 0, v = value.toString();
    return pattern.replace(/#/g, _ => v[i++]);
};
/*--------------------------------------------------------------------------------*/
const numFormat = (val = 0, fix = 0) => {
    if (val >= 10 ** 3 && val < 10 ** 6) {
        val = (val / 1000).toFixed(fix) + ' K';
    }
    else if (val >= 10 ** 6) {
        val = (val / 1000000).toFixed(fix) + ' M';
    }
    else val = val;
    return val;
};
/*--------------------------------------------------------------------------------*/
const toBase64 = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
});
/*--------------------------------------------------------------------------------*/
const parseJWT = (token) => {
    try { return JSON.parse(atob(token.split('.')[1])); }
    catch (e) { return null; }
};
/*--------------------------------------------------------------------------------*/
const wssPacket = (head, data) => {
    let jsonData = '';
    if (isJSON(data)) {
        jsonData = `,"data":${data}`;
    }
    return `{"head":"${head}"${jsonData}}`;
};
const isJSON = (str) => {
    try { return (JSON.parse(str) && !!str); }
    catch (e) { return false; }
};
/*--------------------------------------------------------------------------------*/
const dateDiff = (start, stop) => {
    if (!start || start.indexOf('0000-00-00') >= 0) {
        return 0;
    }
    if (!stop || stop.indexOf('0000-00-00') >= 0) {
        return 0;
    }
    const [y1, m1, d1] = start.split('-');
    const [y2, m2, d2] = stop.split('-');
    const date1 = new Date(Number(y1), Number(m1) - 1, Number(d1)).getTime();
    const date2 = new Date(Number(y2), Number(m2) - 1, Number(d2)).getTime();
    return Math.round((date2 - date1) / (1000 * 60 * 60 * 24));
};
/*--------------------------------------------------------------------------------*/
const timeDiff = (start, stop) => {
    if (!start || start.indexOf('0000-00-00') >= 0) {
        return { h: 0, m: 0, s: 0 };
    }
    if (!stop || stop.indexOf('0000-00-00') >= 0) {
        return { h: 0, m: 0, s: 0 };
    }
    start = start.replace(' ', 'T');
    stop = stop.replace(' ', 'T');
    let date1 = new Date(start);
    let date2 = new Date(stop);
    let msec = date2.getTime() - date1.getTime();

    let hh = Math.floor(msec / 1000 / 60 / 60);
    msec -= hh * 1000 * 60 * 60;
    let mm = Math.floor(msec / 1000 / 60);
    msec -= mm * 1000 * 60;
    let ss = Math.floor(msec / 1000);
    msec -= ss * 1000;
    return { h: hh, m: mm, s: ss };
};
/*--------------------------------------------------------------------------------*/