console.log("calender");

let login_account_deta = {
  id: '2',
  name: '2',
  password: '626949',
  email_id: 'vishalahirwarguna123@gmail.com',
  language: 'hindi',
  theme: 'dark2',
  user_img: '/profile.jpg',
  deta: ''
}

let login_true = false;

var deta = [
  /* {
     date: { d: 01, m: 10, y: 2026 },
     //days: null,
    // time: { h: 0, m: 0 },
     //sound: "",
    // DD:"01",
    // DDMM:"0112",
     msg: "meditation",
     id: 'hsjsbv',
   },*/
]

var public_deta = [
{
  DDMM: "2212",
  msg: "National Mathematics Day",
  id: "nmd_fixed",
  catagary: "national"
},
{
  DDMM: "2512",
  msg: "Christmas Day",
  id: "xms_fixed",
  catagary: "festival"
}]

let language = [
  { name: "hindi" }
]
let theme_index = 0;

let setting_deta = [
  
]

function update_deta() {
  localStorage.setItem('myappdeta', JSON.stringify(deta));
  localStorage.setItem('theme_index', theme_index)
  if (login_true) {
    get_set_account_deta(login_account_deta.id, deta);
    user_update()
  }
  localStorage.setItem('all_accounts', JSON.stringify(all_accounts));
}

function local_connect() {
  let deta_true = localStorage.getItem('myappdeta')
  let all_accounts_true = localStorage.getItem('all_accounts')
  let theme_true = localStorage.getItem('theme_index')
  if (all_accounts_true) {
   // all_accounts = JSON.parse(all_accounts_true)
    console.log('all_accounts', all_accounts)
  }
  if (deta_true) {
    //deta = JSON.parse(localStorage.getItem('myappdeta'))
    console.log("deta set setting", deta)
  }
  if (theme_true) {
    theme_index = Number(theme_true);
  }
}

local_connect()


let r_month = document.getElementById("r_month");
let r_year = document.getElementById("r_year");
const days7 = [
  'रविवार', // Sunday
  'सोमवार', // Monday
  'मंगलवार', // Tuesday
  'बुधवार', // Wednesday
  'गुरुवार', // Thursday
  'शुक्रवार', // Friday
  'शनिवार' // Saturday
];
let ymonth = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];
let todaydate = new Date().getDate()
let daydate = todaydate;
let month = new Date().getUTCMonth() + 1;
let year = new Date().getFullYear()
if (daydate < 9 || daydate == 9) { daydate = '0' + daydate }
if (month < 9 || month == 9) { month = '0' + month }
console.log(daydate + "/" + month + "/" + year);

function update_month(mm, yyyy) {
  mm = mm - 1;
  let display_month = document.getElementById('month');
  display_month.innerHTML = '';
  r_month.innerText = ymonth[mm]
  r_year.innerText = yyyy;
  let dates = new Date(yyyy, mm + 1, 0).getDate();
  let days_war = new Date(yyyy, mm, 1).getDay();
  for (var i = 0; i < days_war; i++) {
    let span = document.createElement('span')
    span.innerText = '';
    display_month.append(span)
  }
  for (var i = 1; i < dates + 1; i++) {
    let span = document.createElement('span')
    if (yyyy == year) {
      if (mm == month - 1) {
        if (i == todaydate) {
          span.classList.add("hoverd");
        }
      }
    }
    
    function date_dot(y, m, d) {
      m = m + 1;
      if (d < 10) {
        d = "0" + d;
      } else {
        d = String(d)
      }
      if (m < 10) {
        m = "0" + m;
      } else {
        m = String(m)
      }
      y = String(y)
      let lenth = datefilter(d, m, y).length;
      if (lenth > 0) {
        span.classList.add("dot");
        //  console.log(y, m, d);
      }
    }
    let day = new Date(yyyy, mm, i).getDay();
    if (day == 0) {
      span.classList.add("Sunday");
    }
    date_dot(yyyy, mm, i)
    span.innerText = i
    display_month.append(span)
  }
  let d = todaydate;
  daylistening()
  //Createdaydeta(d,mm,yyyy);
}
let view_month = 12;
let view_year = 2025;
view_month = new Date().getMonth() + 1;
view_year = new Date().getFullYear();
update_month(view_month, view_year)

function backward() {
  if (view_month == 1) {
    view_month = 12;
    view_year--;
  } else {
    view_month--;
  }
  update_month(view_month, view_year)
}

function forward() {
  if (view_month == 12) {
    view_month = 1;
    view_year++;
  } else {
    view_month++;
  }
  update_month(view_month, view_year)
}

let toddaycontener = document.querySelector(".todayalertmsgcontener")

let selected_date = { d: 24, m: 10, y: 2026 }

function Createdaydeta(d, m, y) {
  selected_date.d = d
  selected_date.m = m
  selected_date.y = y
  clear_msgbox_container()
  let day = new Date(y, m - 1, d).getDay();
  if (d < 10) {
    d = "0" + d;
  }
  deta.forEach((e) => {
    if (e.date) {
      if (e.date.d == d) {
        if (e.date.m == m) {
          if (e.date.y == y) {
            create_msgbox(e.msg, 1, e.id, 'date')
          }
        }
      }
    }
  })
  deta.forEach((e) => {
    if (e.days) {
      day = String(day);
      if (e.days == day || e.days == '7') {
        create_msgbox(e.msg, 1, e.id, 'day')
      }
    }
  })
  if (m < 10) {
    m = "0" + m;
  }
  let DD = deta.filter(r => r.DD == d)
  for (var i = 0; i < DD.length; i++) {
    create_msgbox(DD[i].msg, 1, DD[i].id, DD[i]
      .catagary)
  }
  
  let DDMM = d + '' + m;
  let DD_MM = deta.filter(r => r.DDMM == DDMM)
  for (var i = 0; i < DD_MM.length; i++) {
    create_msgbox(DD_MM[i].msg, 1, DD_MM[i].id, DD_MM[i]
      .catagary)
  }
  
  let date_p = document.getElementById("select_date");
  date_p.innerText = "" + d + "/" + m + "/" + y + "";
  
}



function create_msgbox(msg, div_index, note_id, catagary) {
  let msgbox_container = document.getElementById("msgbox_container")
  let div = document.createElement("div")
  div.classList.add("msgbox")
  let type = document.createElement("div");
  type.classList.add('type');
  type.innerText = 'note';
  if (catagary) {
    type.innerText = catagary;
  }
  let msg_p = document.createElement("p")
  msg_p.innerText = msg;
  let div2 = document.createElement("div");
  div2.classList.add("change")
  let i = document.createElement("i");
  let i2 = document.createElement("i");
  i.classList.add("fa", "fa-edit");
  i2.classList.add("fa", "fa-trash-o");
  i2.setAttribute('onclick', "remove_note('" + note_id + "')");
  i.setAttribute('onclick', "note_edit('" + note_id + "')");
  div2.append(i, i2)
  div.append(type, msg_p, div2)
  msgbox_container.append(div)
  if (div_index == 2) {
    msgbox_container = document.getElementById("msgbox_container2")
    msgbox_container.append(div)
  }
  if (div_index == 3) {
    msgbox_container = document.getElementById("msgbox_container3")
    msgbox_container.append(div)
  }
}

//clear_msgbox_container(2)
//create_msgbox("hh", 2)

function clear_msgbox_container(index) {
  document.getElementById("msgbox_container").innerHTML = '';
  if (index == 2) {
    document.getElementById("msgbox_container2").innerHTML = '';
  }
  if (index == 3) {
    document.getElementById("msgbox_container3").innerHTML = '';
  }
}



function daylistening() {
  let display_month_day = Array.from(document.getElementById("month")
    .getElementsByTagName("span"));
  display_month_day.forEach((e) => {
    e.addEventListener('click', () => {
      Createdaydeta(e.innerText, view_month, view_year);
    })
    e.addEventListener('dblclick', () => {
      divtoggle('not_tab');
      //  view_year= toString.apply(view_year)
      //     view_month= toString.apply(view_month)
      //console.log(view_year+'-'+view_month+'-'+e.innerText)
      inter_deta_change('date')
      let dd = e.innerText;
      let mm = view_month;
      let yy = view_year;
      if (e.innerText < 10) {
        dd = "0" + e.innerText;
      }
      if (mm < 10) {
        mm = "0" + mm;
      }
      let date = "" + yy +
        '-' + mm + '-' + dd + "";
      document.getElementById(
        "notebooks_date_time").value = date;
      
    })
  })
}


function notebooks(d_t_d) {
  let notebooks_date_time_type = document.getElementById(
    "notebooks_date_time").value;
  let select_day = document.getElementById(
    "select_day").value;
  let notebooks_msg = document.getElementById("notebooks_msg").value
  let note_id = get_random_id(5);
  if (d_t_d == "days") {
    if (select_day == "") {
      alert('please select day ');
    } else {
      if (notebooks_msg == "") {
        alert('please type notes ');
        return
      } else {
        deta.push({
          days: select_day,
          msg: notebooks_msg,
          id: note_id,
          catagary: 'day'
        })
        console.log(deta)
        update_deta()
        alert('set successfull')
      }
      setTimeout(() => {
        local_connect()
        divtoggle('not_tab')
      }, 100)
    }
  }
  
  if (d_t_d == "time") {
    let fulltime = notebooks_date_time_type.split(':');
    if (fulltime == "") {
      alert('please select time ');
    } else {
      if (notebooks_msg == "") {
        alert('please type notes ');
        return
      } else {
        deta.push({
          time: { h: fulltime[0], m: fulltime[1] },
          msg: notebooks_msg,
          id: note_id,
          catagary: 'time'
        })
        console.log(deta)
        update_deta()
        alert('set successfull')
      }
      setTimeout(() => {
        local_connect()
        divtoggle('not_tab')
      }, 100)
    }
  }
  if (d_t_d == "date") {
    let fulldate = notebooks_date_time_type.split('-');
    let fulldateDD = fulldate[2];
    let fulldateMM = fulldate[1];
    let fulldateYYYY = fulldate[0];
    let msgtext = notebooks_msg;
    if (fulldate == "") {
      alert('date is not set');
    } else {
      if (notebooks_msg == "") {
        alert('please type notes');
        return
      } else {
        deta.push({
          date: {
            d: fulldateDD,
            m: fulldateMM,
            y: fulldateYYYY
          },
          msg: msgtext,
          id: note_id,
          catagary: 'date'
        });
        console.log(deta)
        update_deta()
        alert('set successfull')
      }
      setTimeout(() => {
        local_connect()
        divtoggle('not_tab')
      }, 100)
    }
  }
  if (d_t_d == 'DDMM') {
    let fulldate = notebooks_date_time_type.split('-');
    let fulldateDD = fulldate[2];
    let fulldateMM = fulldate[1];
    let msgtext = notebooks_msg;
    if (fulldate == "") {
      alert('date is not set');
    } else {
      if (notebooks_msg == "") {
        alert('please type notes');
        return
      } else {
        deta.push({
          DDMM: fulldateDD + fulldateMM,
          msg: msgtext,
          id: note_id,
          catagary: 'DDMM'
        });
        console.log(deta)
        update_deta()
        alert('set successfull')
      }
      setTimeout(() => {
        local_connect()
        divtoggle('not_tab')
      }, 100)
    }
  }
  if (d_t_d == 'DD') {
    let fulldate = notebooks_date_time_type.split('-');
    let fulldateDD = fulldate[2];
    let msgtext = notebooks_msg;
    if (fulldate == "") {
      alert('date is not set');
    } else {
      if (notebooks_msg == "") {
        alert('please type notes');
        return
      } else {
        deta.push({
          DD: fulldateDD,
          msg: msgtext,
          id: note_id,
          catagary: 'DD'
        });
        console.log(deta)
        update_deta()
        alert('set successfull')
      }
      setTimeout(() => {
        local_connect()
        divtoggle('not_tab')
      }, 100)
    }
  }
  notebook_clear()
}

function inter_deta_change(d_t_d) {
  let notebooks_input_type = document.getElementById(
    "notebooks_date_time")
  let select_day = document.getElementById('select_day');
  let not_tab_save_btn = document.getElementById(
    'not_tab_save_btn');
  
  if (d_t_d == "date") {
    select_day.value = null;
    notebooks_input_type.setAttribute('type', 'date');
    not_tab_save_btn.setAttribute("onclick", "notebooks('date')");
    notebooks_input_type.classList.remove('none');
    select_day.classList.add('none');
  }
  if (d_t_d == "time") {
    select_day.value = null;
    notebooks_input_type.setAttribute('type', 'time');
    not_tab_save_btn.setAttribute("onclick", "notebooks('time')");
    notebooks_input_type.classList.remove('none');
    select_day.classList.add('none');
  }
  if (d_t_d == "days") {
    not_tab_save_btn.setAttribute("onclick", "notebooks('days')");
    notebooks_input_type.value = 0;
    notebooks_input_type.classList.add('none');
    select_day.classList.remove('none');
  }
  if (d_t_d == 'DDMM') {
    not_tab_save_btn.setAttribute("onclick", "notebooks('DDMM')");
    notebooks_input_type.setAttribute('type', 'date');
    notebooks_input_type.classList.remove('none');
    select_day.classList.add('none');
    
  }
  if (d_t_d == 'DD') {
    not_tab_save_btn.setAttribute("onclick", "notebooks('DD')");
    notebooks_input_type.setAttribute('type', 'date');
    notebooks_input_type.classList.remove('none');
    select_day.classList.add('none');
  }
}

function notebook_clear() {
  document.getElementById("notebooks_date_time").value = "";
  document.getElementById("select_day").value = null;
  document.getElementById("notebooks_msg").value = "";
}


function divtoggle(divid, openYclose) {
  let a = document.getElementById(divid)
  let decide = " ";
  for (var i = 0; i < a.classList.length; i++) {
    if (a.classList[i] == "none") {
      decide = "none";
    }
  }
  if (openYclose == 'open') {
    decide = "none"
  }
  if (openYclose == 'close') {
    decide = " "
  }
  if (decide == "none") {
    a.classList.remove("none")
  } else {
    a.classList.add("none")
  }
}

function datefilter(d, m, y) {
  // Tab to edit
  let newarray = deta.filter(deta => deta.date)
  newarray = newarray.filter(newarray => newarray.date.d == d &&
    newarray.date.m == m && newarray.date.y == y);
  return newarray
}

function myalldeta_view(type) {
  clear_msgbox_container(2)
  type = type;
  let a
  if (type == 'all') {
    a = deta.filter(deta => deta);
  }
  if (type == 'date') {
    a = deta.filter(deta => deta.date)
  }
  if (type == 'time') {
    a = deta.filter(deta => deta.time)
  }
  if (type == 'days') {
    a = deta.filter(deta => deta.days)
  }
  if (type == 'DD') {
    a = deta.filter(deta => deta.DD)
  }
  if (type == 'DDMM') {
    a = deta.filter(deta => deta.DDMM)
  }
  for (var i = 0; i < a.length; i++) {
    create_msgbox(a[i].msg, 2, a[i].id, a[i].catagary);
  }
  console.log(a)
}

function remove_note(note_id) {
  let a = confirm("delete this note");
  if (a == true) {
    let id = deta.filter(deta => deta.id !== note_id);
    deta = id;
    update_deta()
  }
}

function note_edit(note_id) {
  let a = confirm("edit this note");
  if (a == true) {
    let new_msg = prompt("type new msg");
    if (!new_msg || new_msg == '') {
      alert('blank not allow');
      return
    }
    let id = deta.filter(deta => deta.id == note_id);
    id[0].msg = new_msg
    update_deta()
  }
}
//remove_note()

function get_random_id(length) {
  let a = ["a", "b", "c", "d", "f", "g", "h", "i", "j", "k", "l",
    "m",
    "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y",
    "z",
    "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L",
    "M",
    "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y",
    "Z",
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9
  ]
  let id = "";
  for (let i = 0; i < length; i++) {
    id += a[Math.floor(Math.random() * a.length)];
  }
  return id
}
//get_random_id(5)

function a_link(link) {
  let a = document.createElement('a');
  a.setAttribute('href', link);
  a.click();
}

function search() {
  clear_msgbox_container(3)
  let q = document.getElementById('search_input').value;
  q = q.toLowerCase()
  const filtered = deta.filter(r => r.msg.toLowerCase().includes(q))
  for (var i = 0; i < filtered.length; i++) {
    let type = filtered[i].catagary;
    create_msgbox(filtered[i].msg, 3, filtered[i].id, type)
  }
  if (filtered.length == 0) {
    create_msgbox("कोई रिकॉर्ड नहीं मिला", 3);
    // console.log(q)
  }
}
//search()

function select_date_change(back_next) {
  let d = selected_date.d;
  let m = selected_date.m;
  let y = selected_date.y;
  if (back_next == "back") {
    if (d == 1) {
      if (m == 1) {
        m = 12;
        y--;
      } else {
        m--;
      }
      d = new Date(y, m, 0).getDate();
    } else {
      d--;
    }
  }
  if (back_next == "next") {
    let dd = new Date(y, m, 0).getDate();
    if (d == dd) {
      if (m == 12) {
        m = 1;
        y++;
      } else {
        m++;
      }
      d = 1;
    } else {
      d++;
    }
  }
  //console.log(d, m, y)
  Createdaydeta(d, m, y)
}

function deletemydeta() {
  let yn = confirm('sure delete all deta')
  if (yn) {
    deta = [];
    update_deta()
  }
}

function deletemyaccount() {
  let yn = confirm('sure delete account')
  if (yn) {
    localStorage.clear();
    deta = "";
    let id = login_account_deta.id
    postAction({ action: 'delete', id });
    a_link('#')
  }
}

let theme_deta = [
{
  name: "light",
  bgc: "#FFFFFF",
  bgchover: " #3A3A3A",
  color: " #817BFF",
  shadow: "#C9C9C985",
  hover: "#BCBCBCDB"
},
{
  name: "dark",
  bgc: "#000000",
  bgchover: " #FFFFFF",
  color: " #FFB811",
  shadow: "#C9C9C985",
  hover: "#BCBCBCDB"
}, {
  name: "dark2",
  bgc: "#000000",
  bgchover: "#3E82DEC7",
  color: "#FFFFFF",
  shadow: " #BDD9EE",
  hover: "#77ADFF"
}]

function get_theme_value(value) {
  for (var i = 0; i < theme_deta.length; i++) {
    if (theme_deta[i].name == value) {
      return i
    }
  }
}

function themes(value) {
  let length = theme_deta.length;
  if (value == 'next') {
    if (theme_index == length - 1) {
      theme_index = 0;
    } else {
      theme_index++;
    }
  }
  let theme = theme_deta[theme_index];
  document.documentElement.style.setProperty('--bgc', theme.bgc);
  document.documentElement.style.setProperty('--bgchover', theme
    .bgchover);
  document.documentElement.style.setProperty('--color', theme
    .color);
  document.documentElement.style.setProperty('--shadow', theme
    .shadow);
  document.documentElement.style.setProperty('--hover', theme
    .hover);
  console.log('theme = ' + theme.name)
  update_deta()
}






document.onloadstart = loded_f();

function loded_f() {
  Createdaydeta(todaydate, month, year)
  check_login()
  inter_deta_change('days')
  themes()
  //load_public_deta()
}


function login_page_change(type) {
  let login_div = document.getElementById('login_div')
  let log_p = login_div.getElementsByClassName('log_p')[0];
  let email = document.getElementById('login_email');
  let mobie = document.getElementById('login_password');
  let submit_btn = document.getElementById('submit_btn');
  if (type == 'find_id') {
    log_p.innerText = 'find account'
    email.placeholder = 'Email id'
    mobie.type = 'number'
    mobie.placeholder = 'Mobile number'
    submit_btn.innerText = 'FIND'
    submit_btn.setAttribute('onclick', "login_page_change('find_id')")
  }
  if (type == 'login') {
    log_p.innerText = 'login account'
    email.placeholder = 'Email id '
    mobie.type = 'password'
    mobie.placeholder = 'password'
    submit_btn.innerText = 'login'
    submit_btn.setAttribute('onclick', "login()")
  }
  if (type == 'create_account') {
    log_p.innerText = 'create account'
    email.placeholder = 'Enter Email id '
    mobie.type = 'password'
    mobie.placeholder = 'create password '
    submit_btn.innerText = 'create'
    submit_btn.setAttribute('onclick', 'create_acc()')
  }
  
  
}
//login_page_change('find_id')
function check_login() {
  let user_email = localStorage.getItem('user_email');
  let password = localStorage.getItem('user_password');
  let em = null
  if (all_accounts == null) {} else {
    em = all_accounts.filter(r => r.Email_id == user_email);
  }
  if (user_email) {
    if (em.length == 1) {
      let ps = all_accounts.filter(r => r.password == password)
      if (ps.length == 1) {
        console.log('login successfully')
        login_account_deta = em[0];
        login_true = true
        login_save()
        login_update()
        console.log(login_account_deta)
      }
    }
  } else {
    login_true = false
    console.log('not any login account')
  }
}
//divtoggle('navbox')

function login_save() {
  let id = login_account_deta.id
  let password = login_account_deta.password
  let email = login_account_deta.Email_id
  let user_image = login_account_deta.user_img
  
  localStorage.setItem('user_id', id)
  localStorage.setItem('user_password', password)
  localStorage.setItem('user_email', email)
  localStorage.setItem('user_img', user_image)
}

function login() {
  let email = document.getElementById('login_email').value;
  let password = document.getElementById('login_password').value;
  let em = null;
  console.log(all_accounts)
  if (all_accounts.length == 0) {
    alert('create account')
  } else {
    em = all_accounts.filter(r => r.Email_id == email)
    console.log(em)
    if (em.length == 1) {
      if (em[0].password == password) {
        login_account_deta = em[0];
        login_save()
        check_login()
        themes()
        alert('login successfully')
      } else {
        alert('password check')
        return
      }
    } else {
      alert('this email id not register')
      return
    }
  }
}

//document.getElementById('login_email').value='hjjdkd';
//login()

function login_update() {
  let user_img = Array.from(document.getElementsByClassName(
    'user_img'))
  let user_name = Array.from(document.getElementsByClassName(
    'user_name'))
  let user_id = Array.from(document.getElementsByClassName(
    'user_id'))
  let user_email = Array.from(document.getElementsByClassName(
    'user_email'))
  let user_password = Array.from(document.getElementsByClassName(
    'user_password'))
  let user_language = Array.from(document.getElementsByClassName(
    'user_language'))
  divtoggle('login_div', 'close')
  divtoggle('login_navbtn', 'close')
  divtoggle('navbar_user_dp', 'open')
  divtoggle('userdiv', 'open')
  let user_deta = login_account_deta
  theme_index = get_theme_value(user_deta.theme)
  if (login_account_deta.deta) {
    deta = JSON.parse(login_account_deta.deta)
  }
  user_img.forEach((e) => {
    e.src = user_deta.user_img
  })
  user_name.forEach((e) => {
    e.innerText = user_deta.name
  })
  user_id.forEach((e) => {
    e.innerText = user_deta.id
  })
  user_email.forEach((e) => {
    e.innerText = user_deta.Email_id
  })
  user_password.forEach((e) => {
    e.innerText = user_deta.password
  })
  user_language.forEach((e) => {
    e.innerText = user_deta.language
  })
}

//login_update()

function logout() {
  let yy = confirm('logout')
  if (yy) {
    localStorage.setItem('myappdeta', JSON.stringify([]));
    localStorage.setItem('user_id', '')
    localStorage.setItem('user_password', '')
    localStorage.setItem('user_email', '')
    localStorage.setItem('user_img', '')
    a_link('')
  }
}

function get_set_account_deta(user_id, data) {
  let user = all_accounts.find(r => r.id == user_id)
  user.deta = JSON.stringify(data)
}


function create_acc() {
  let email = document.getElementById('login_email').value;
  let password = document.getElementById('login_password').value;
  const payload_create = {
    action: 'create',
    id: get_random_id(5),
    name: 'test',
    mobile_number: 'mobile_number',
    Email_id: email,
    password: password,
    language: 'hindi',
    theme: 'light',
    user_img: '',
    deta: '[{"date":{"d":"01","m":"01","y":"2027"},"msg":"Happy new year ","id":"inRAR","catagary":"date"}]',
  };
  
  let valid = all_accounts.filter(e => e.Email_id == email)
  
  if (valid.length == 1) {
    alert('email id already registered')
    login_page_change('login')
  } else {
    if (password.length > 5) {
      alert('create acc successful')
      postAction(payload_create)
      console.log(all_accounts)
    } else {
      alert('password minimum five letter')
      console.log(password.lenth)
    }
  }
  update_deta()
}


function user_update() {
  // Tab to edit
  const payload_update = {
    action: 'update',
    id: login_account_deta.id,
    name: 'test',
    mobile_number: '',
    Email_id: login_account_deta.Email_id,
    password: login_account_deta.password,
    language: login_account_deta.language,
    theme: login_account_deta.theme,
    user_img: login_account_deta.user_img,
    deta: JSON.stringify(deta),
  };
  postAction(payload_update)
}