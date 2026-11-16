const dashboards = document.querySelector("#Dashboards");
const openBtn = document.querySelector("#bars");
openBtn.addEventListener("click", () => {
  dashboards.classList.toggle("active");
});
const option = document.querySelector("#option");
const add = document.querySelector("#adds");
add.addEventListener("click", () => {
  option.classList.toggle("active");
});
const createclassmodel = document.querySelector("#createClassModal");
const closemodel = document.querySelector("#closeModal");
const cancelBtn = document.querySelector("#cancelBtn");
const createclassForm = document.querySelector(".createClassForm");
document.querySelector("#createclass").addEventListener("click", () => {
  createclassmodel.classList.add("active");
  option.classList.remove("active");
});
closemodel.addEventListener("click", () => {
  createclassmodel.classList.remove("active");
});
cancelBtn.addEventListener("click", () => {
  createclassmodel.classList.remove("active");
});
const joinClassmodel = document.querySelector("#joinClassModel");
const joinBtn = document.querySelector("#JoinBtn");
const cancelBtns = document.querySelector("#cancelBtns");
const closemodels = document.querySelector("#closeModals");
document.querySelector("#joinclass").addEventListener("click", () => {
  joinClassmodel.classList.add("active");
  option.classList.remove("active");
});
closemodels.addEventListener("click", () => {
  joinClassmodel.classList.remove("active");
});
cancelBtns.addEventListener("click", () => {
  joinClassmodel.classList.remove("active");
});
const showcalender = document.querySelector("#showcalender");
const calenderbtn = document.querySelector("#Calender");
calenderbtn.addEventListener("click", () => {
  showcalender.classList.toggle("active");
});
const calender = document.querySelector("#calenders");
const monthyear = document.querySelector("#monthyear");
const prevBtn = document.querySelector("#prevmonth");
const nextBtn = document.querySelector("#nextmonth");
let currentdate = new Date();

function genratecalender() {
  calender.innerHTML = `
        <div class="day">Sun</div>
        <div class="day">Mon</div>
        <div class="day">Tue</div>
        <div class="day">Wed</div>
        <div class="day">Thu</div>
        <div class="day">Fri</div>
        <div class="day">Sat</div>
    `;
  const currentyear = currentdate.getFullYear();
  const currentmonth = currentdate.getMonth();
  const monthname = currentdate.toLocaleString("default", {
    month: "long",
  });
  monthyear.textContent = `${monthname},${currentyear}`;
  const firstday = new Date(currentyear, currentmonth, 1).getDay();
  const totalday = new Date(currentyear, currentmonth + 1, 0).getDate();
  for (let i = 0; i < firstday; i++) {
    const emptyDate = document.createElement("div");

    emptyDate.classList.add("date");

    calender.appendChild(emptyDate);
  }
  for (let day = 1; day <= totalday; day++) {
    const dateElement = document.createElement("div");
    dateElement.classList.add("date");
    dateElement.textContent = day;
    if (
      day === new Date().getDate() &&
      currentmonth === new Date().getMonth() &&
      currentyear === new Date().getFullYear()
    ) {
      dateElement.classList.add("today");
    }
    calender.appendChild(dateElement);
  }
}
genratecalender();
prevBtn.addEventListener("click", () => {
  currentdate.setMonth(currentdate.getMonth() - 1);
  genratecalender();
});
nextBtn.addEventListener("click", () => {
  currentdate.setMonth(currentdate.getMonth() + 1);
  genratecalender();
});

const classname = document.querySelector("#classname");
const section = document.querySelector("#section");
const subject = document.querySelector("#subject");
const room = document.querySelector("#room");
const createClassBtn = document.querySelector("#createBtn");
const cancelClassBtn = document.querySelector("#cancelBtn");
let classes = [];
const classcards = document.querySelector("#classcards");
createClassBtn.addEventListener("click", () => {
  const classnamevalue = classname.value;
  const sectionvalue = section.value;
  const subjectvalue = subject.value;
  const roomvalue = room.value;
  console.log(classnamevalue);
  console.log(sectionvalue);
  console.log(subjectvalue);
  console.log(roomvalue);
  const classcode = genrateclasscode();
  console.log(classcode);
  const newclass = {
    classname: classnamevalue,
    section: sectionvalue,
    subject: subjectvalue,
    room: roomvalue,
    classcode: classcode,
  };
  classes.push(newclass);
  console.log(classes);
  const card = document.createElement("div");
  card.classList.add("class-card");
  const cardtitle = document.createElement("h3");
  cardtitle.textContent = newclass.classname;
  card.appendChild(cardtitle);
  classcards.appendChild(card);
  const cardsections = document.createElement("p");
  cardsections.textContent = "Section " + newclass.section;
  card.appendChild(cardsections);
  const cardsubject = document.createElement("p");
  cardsubject.textContent = "Subject " + newclass.subject;
  card.appendChild(cardsubject);
  const cardRoom = document.createElement("p");
  cardRoom.textContent = "Room " + newclass.room;
  card.appendChild(cardRoom);
  const cardclasscode = document.createElement("p");
  cardclasscode.textContent = "ClassCode " + newclass.classcode;
  card.appendChild(cardclasscode);
  classname.value = "";
  section.value = "";
  subject.value = "";
  room.value = "";
  createclassmodel.classList.remove("active");
});

function genrateclasscode() {
  const character = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890";

  let code = "";
  for (let i = 0; i < 6; i++) {
    const randomindex = Math.floor(Math.random() * character.length);
    const randomcharecter = character[randomindex];
    code += randomcharecter;
  }
  return code;
}
const joinCLass = document.querySelector("code");
const joinclassBtn = document.querySelector("#JoinBtn");
joinclassBtn.addEventListener("click", () => {
  const codeValue = code.value.trim();
  console.log(codeValue);
  const foundClass = classes.find((item) => {
    return item.classcode === codeValue;
  });
  console.log(foundClass);
  if (!foundClass) {
    alert("Invalid Class Code");
    return;
  }

  const joinedClass = foundClass;

  const joinedCard = document.createElement("div");
  joinedCard.classList.add("class-card");

  const joinedTitle = document.createElement("h3");
  joinedTitle.textContent = joinedClass.classname;
  joinedCard.appendChild(joinedTitle);

  const joinedSection = document.createElement("p");
  joinedSection.textContent = "Section: " + joinedClass.section;
  joinedCard.appendChild(joinedSection);

  const joinedSubject = document.createElement("p");
  joinedSubject.textContent = "Subject: " + joinedClass.subject;
  joinedCard.appendChild(joinedSubject);

  const joinedRoom = document.createElement("p");
  joinedRoom.textContent = "Room: " + joinedClass.room;
  joinedCard.appendChild(joinedRoom);

  classcards.appendChild(joinedCard);
});

const peopleBtn = document.querySelector("#people");
const peopleSection = document.querySelector("#people-page");

peopleBtn.addEventListener("click", () => {
  document.querySelector(".dashboard").classList.remove("active");
  document.querySelector(".calender-page").classList.remove("active");
  peopleSection.classList.toggle("active");
});

let addTeacherBtn = document.getElementById("addTeacherBtn");
let teacherFormOverlay = document.getElementById("teacherFormOverlay");
let cancelTeacherBtn = document.querySelector("#cancelTeacherBtn");

addTeacherBtn.addEventListener("click", () => {
  teacherFormOverlay.classList.add("active");
});
cancelTeacherBtn.addEventListener("click", () => {
  teacherFormOverlay.classList.remove("active");
});

const Teacherform = document.querySelector("#teacherForm");
const Teachername = document.querySelector("#teacherName");
const TeacherEmail = document.querySelector("#teacherEmail");
const TeacherPassword = document.querySelector("#teacherPassword");
const Teacherlist = document.querySelector(".teacher-list");

let Teacher = [];

Teacherform.addEventListener("submit", (evet) => {
  evet.preventDefault();
  let Teachernamevalue = Teachername.value.trim();
  let TeacherEmailvalue = TeacherEmail.value.trim();
  let duplicate = Teacher.some((value) => {
    return (
      value.TeacherEmails.toLowerCase() === TeacherEmailvalue.toLowerCase()
    );
  });

  if (duplicate) {
    alert("Email already exists!");
    return;
  }

  const TeacherCard = {
    Teachernames: Teachernamevalue,
    TeacherEmails: TeacherEmailvalue,
  };
  Teacher.push(TeacherCard);
  console.log(Teacher);

  let Teachercards = document.createElement("div");
  Teachercards.classList.add("Teacher-card");
  const teachertitle = document.createElement("h3");
  teachertitle.textContent = TeacherCard.Teachernames;
  Teachercards.appendChild(teachertitle);
  let Emails = document.createElement("p");
  Emails.textContent = TeacherCard.TeacherEmails;
  Teachercards.appendChild(Emails);
  Teacherlist.append(Teachercards);
  Teacherform.reset();
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  Teachercards.append(deleteBtn);
  deleteBtn.addEventListener("click", () => {
    let index = Teacher.findIndex((item) => {
      return item.TeacherEmails === TeacherCard.TeacherEmails;
    });

    Teacher.splice(index, 1);

    Teachercards.remove();
  });

  const TeacherEditBtn = document.createElement("button");
  TeacherEditBtn.textContent = "Edit";
  Teachercards.append(TeacherEditBtn);
  TeacherEditBtn.addEventListener("click", () => {
    let Teachernameprompt = prompt(`Current Name ${TeacherCard.Teachernames}`);
    let TeacherEmailPrompt = prompt(
      `Current Email ${TeacherCard.TeacherEmails}`
    );

    if (Teachernameprompt === null) {
      return;
    }
    if (TeacherEmailPrompt === null) {
      return;
    }

    if (Teachernameprompt.trim() === "" || TeacherEmailPrompt.trim() === "") {
      alert("Please Ente Both Field");
      return;
    }
    let duplicate = Teacher.some((value) => {
      return (
        value !== TeacherCard &&
        value.TeacherEmails.toLowerCase() ===
          TeacherEmailPrompt.trim().toLowerCase()
      );
    });

    if (duplicate) {
      alert("This email already belongs to another teacher!");
      return;
    }

    TeacherCard.Teachernames = Teachernameprompt.trim();
    TeacherCard.TeacherEmails = TeacherEmailPrompt.trim();
    teachertitle.textContent = TeacherCard.Teachernames;
    Emails.textContent = TeacherCard.TeacherEmails;
  });
});


// Student Section Js 
let StudentForm = document.querySelector("#studentForm");
let Sname = document.querySelector("#studentName");
let Semail = document.querySelector("#studentEmail");
let Slist = document.querySelector("#studentList");
let Scount = document.querySelector("#studentCount");
let AddSBtn = document.querySelector("#addStudentBtn");
let Soverlay = document.querySelector("#studentFormOverlay");
let CancelSBtn = document.querySelector("#cancelStudentBtn");

let Students = [];

AddSBtn.addEventListener("click",()=>{
    Soverlay.classList.add("active");
})
CancelSBtn.addEventListener("click",()=>{
    Soverlay.classList.remove("active");
})

StudentForm.addEventListener("submit",(event)=>{
    event.preventDefault();
    let SnameValue=Sname.value.trim();
    let SemailValue = Semail.value.trim();
    let Sobject ={
        Snames:SnameValue,
        Semail:SemailValue
    }
    Students.push(Sobject);
    console.log(Students);
    let Slength=Students.length;
    console.log(Slength);
    Scount.textContent=Slength;

    let Scard = document.createElement("div");
  Scard.classList.add("Student-card");
let Stnames=document.createElement("h3");
Stnames.textContent=Sobject.Snames;
let Stemail=document.createElement("p");
Stemail.textContent=Sobject.Semail;
Scard.appendChild(Stnames);
Scard.appendChild(Stemail);
Slist.append(Scard);
StudentForm.reset();
const DeleteBtn = document.createElement("button");
DeleteBtn.textContent="Delete";
Scard.append(DeleteBtn);
DeleteBtn.addEventListener("click",(event)=>{
  let indexes = Students.findIndex((item)=>{
    return item.Semail===Sobject.Semail;
  })

  Students.splice(indexes,1);
  Scard.remove();
      Scount.textContent = Students.length;
  
})
  const EditBtn=document.createElement("button");
  EditBtn.textContent="Edit";
  Scard.append(EditBtn);

EditBtn.addEventListener("click", (event) => {
    let StudentNamePrompt = prompt(
        `Current Student Name: ${Sobject.Snames}\nEnter New Name:`
    );

    if (StudentNamePrompt === null) {
        return;
    }

    let NewName = StudentNamePrompt.trim();

    if (NewName === "") {
        alert("Student name cannot be empty!");
        return;
    }

    Sobject.Snames = NewName;
    Stnames.textContent = NewName;
     let StudentEmailPrompt = prompt(
    `Current Student Email: ${Sobject.Semail}\nEnter New Email:`
);

if (StudentEmailPrompt === null) {
    return;
}

let NewEmail = StudentEmailPrompt.trim();

if (NewEmail === "") {
    alert("Student email cannot be empty");
    return;
}
let EmailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!EmailPattern.test(NewEmail)) {
    alert("Please enter a valid email address!");
    return;
}


let EmailExists = Students.some((item) => {
    return item.Semail.toLowerCase() === NewEmail &&
           item.Semail !== Sobject.Semail;
});

if (EmailExists) {
    alert("This email already exists!");
    return;
}


Sobject.Semail = NewEmail;
Stemail.textContent = NewEmail;
})

});









