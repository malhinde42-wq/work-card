// ===============================
// التخزين المحلي
// ===============================

const STORAGE_KEY = "teamMembers";

// جلب الأعضاء المحفوظين
function getMembers() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

// حفظ الأعضاء
function saveMembers(members) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
}


// ===============================
// فتح نافذة إضافة عضو
// ===============================

function openModal() {
    document
        .getElementById("memberModal")
        .classList.add("active");
}


// ===============================
// إغلاق النافذة
// ===============================

function closeModal() {
    document
        .getElementById("memberModal")
        .classList.remove("active");
}


// ===============================
// إغلاق النافذة عند الضغط خارجها
// ===============================

document
    .getElementById("memberModal")
    .addEventListener("click", function (e) {

        if (e.target === this) {
            closeModal();
        }

    });


// ===============================
// زيادة العدادات
// ===============================

function increaseCounter(button) {

    const card = button.closest(".member-card");

    const memberId = card.dataset.id;

    const counter = button.querySelector(".counter");

    let number = parseInt(counter.textContent) || 0;

    number++;

    counter.textContent = number;


    // تحديث الرقم داخل localStorage
    const members = getMembers();

    const member = members.find(m => m.id === memberId);

    if (!member) return;


    // معرفة أي عداد تم الضغط عليه
    const statItems = card.querySelectorAll(".stat-item");

    const index = Array.from(statItems).indexOf(button);


    if (index === 0) {
        member.friends = number;
    }

    else if (index === 1) {
        member.projects = number;
    }

    else if (index === 2) {
        member.articles = number;
    }


    saveMembers(members);
}


// ===============================
// حذف عضو
// ===============================

function removeMember(button) {

    const card =
        button.closest(".member-card");

    const memberId =
        card.dataset.id;

    const name =
        card.querySelector("h3").textContent;


    const confirmDelete =
        confirm(
            `هل تريد حذف العضو ${name}؟`
        );


    if (!confirmDelete) {
        return;
    }


    // حذف العضو من localStorage
    let members = getMembers();

    members = members.filter(
        member => member.id !== memberId
    );


    saveMembers(members);


    // حذف البطاقة من الصفحة
    card.remove();


    alert(`تم حذف العضو ${name} بنجاح`);
}


// ===============================
// عرض الملف الشخصي
// ===============================

function showProfile(name) {

    alert(
        "الملف الشخصي للعضو: " + name
    );

}


// ===============================
// إنشاء بطاقة عضو
// ===============================

function createMemberCard(member) {

    const card =
        document.createElement("div");

    card.className = "member-card";

    // إعطاء البطاقة ID خاص
    card.dataset.id = member.id;


    card.innerHTML = `

        <div class="card-top-icons">

            <a href="tel:${member.phone}"
               class="icon-btn"
               title="اتصال">

                <i class="fa-solid fa-phone"></i>

            </a>


            <a href="mailto:${member.email}"
               class="icon-btn"
               title="إرسال بريد">

                <i class="fa-solid fa-envelope"></i>

            </a>

        </div>


        <div class="member-image">

            <img src="${member.image}"
                 alt="${member.name}">

        </div>


        <h3>${member.name}</h3>


        <p class="job">
            ${member.job}
        </p>


        <div class="statistics">


            <button onclick="increaseCounter(this)"
                    class="stat-item">

                <i class="fa-solid fa-user-group"></i>

                <span class="counter">
                    ${member.friends}
                </span>

                <small>
                    مشترك
                </small>

            </button>


            <button onclick="increaseCounter(this)"
                    class="stat-item">

                <i class="fa-solid fa-diagram-project"></i>

                <span class="counter">
                    ${member.projects}
                </span>

                <small>
                    مشروع
                </small>

            </button>


            <button onclick="increaseCounter(this)"
                    class="stat-item">

                <i class="fa-solid fa-newspaper"></i>

                <span class="counter">
                    ${member.articles}
                </span>

                <small>
                    مقال
                </small>

            </button>


        </div>


        <div class="join-date">

            <i class="fa-regular fa-calendar"></i>

            ${member.date}

        </div>


        <div class="card-buttons">


            <button class="profile-btn"
                    onclick="showProfile('${member.name}')">

                الملف الشخصي

            </button>


            <button class="remove-btn"
                    onclick="removeMember(this)">

                حذف

            </button>


        </div>

    `;


    return card;
}


// ===============================
// عرض الأعضاء المحفوظين عند فتح الصفحة
// ===============================

function loadMembers() {

    const container =
        document.getElementById("teamContainer");

    const members =
        getMembers();


    members.forEach(member => {

        const card =
            createMemberCard(member);

        container.appendChild(card);

    });

}


// ===============================
// إضافة عضو جديد
// ===============================

document
    .getElementById("memberForm")
    .addEventListener("submit", function (e) {

        e.preventDefault();


        // جلب البيانات

        const name =
            document.getElementById("memberName").value.trim();

        const job =
            document.getElementById("memberJob").value.trim();

        const phone =
            document.getElementById("memberPhone").value.trim();

        const email =
            document.getElementById("memberEmail").value.trim();

        const image =
            document.getElementById("memberImage").value.trim();

        const friends =
            parseInt(
                document.getElementById("memberFriends").value
            ) || 0;

        const projects =
            parseInt(
                document.getElementById("memberProjects").value
            ) || 0;

        const articles =
            parseInt(
                document.getElementById("memberArticles").value
            ) || 0;


        // إنشاء ID فريد للعضو

        const member = {

            id:
                Date.now().toString(),

            name: name,

            job: job,

            phone: phone,

            email: email,

            image: image,

            friends: friends,

            projects: projects,

            articles: articles,

            date: "انضم اليوم"

        };


        // جلب الأعضاء الحاليين

        const members =
            getMembers();


        // إضافة العضو الجديد

        members.push(member);


        // حفظ الأعضاء

        saveMembers(members);


        // إنشاء البطاقة

        const card =
            createMemberCard(member);


        // إضافة البطاقة للصفحة

        document
            .getElementById("teamContainer")
            .appendChild(card);


        // إعادة ضبط النموذج

        this.reset();


        // إغلاق النافذة

        closeModal();


        // رسالة نجاح

        alert(
            `تمت إضافة ${name} إلى فريق العمل بنجاح`
        );

    });


// ===============================
// تشغيل تحميل الأعضاء عند فتح الصفحة
// ===============================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadMembers();

    }
);