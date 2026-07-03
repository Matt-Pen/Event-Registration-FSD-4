let registrations = [];

//helpers
const $ = (id) => document.getElementById(id);

const setErr = (groupId, show) => {
    const el = $(groupId);
    if (!el) return;
    show ? el.classList.add('error') : el.classList.remove('error');
};

const clearOnInput = (inputId, groupId) => {
    const el = $(inputId);
    if (!el) return;
    el.addEventListener('input', () => setErr(groupId, false));
    el.addEventListener('change', () => setErr(groupId, false));
};

// Field IDs and Input-Group IDs
const fields = [
    ['f-designation', 'ig-designation'],
    ['f-dob', 'ig-dob'],
    ['f-firstname', 'ig-firstname'],
    ['f-lastname', 'ig-lastname'],
    ['f-roll', 'ig-roll'],
    ['f-dept', 'ig-dept'],
    ['f-phone', 'ig-phone'],
    ['f-email', 'ig-email'],
    ['f-eventname', 'ig-eventname'],
    ['f-slot', 'ig-slot'],
    ['f-role', 'ig-role'],
];

fields.forEach(([inputId, groupId]) => clearOnInput(inputId, groupId));

// Phone: digits only 
$('f-phone').addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '');
});


// Validation
const validate = () => {
    let ok = true;

    const require = (id, groupId, condition = null) => {
        const el = $(id);
        const val = el ? el.value.trim() : '';
        const fail = condition ? !condition(val, el) : !val;
        setErr(groupId, fail);
        if (fail) ok = false;
    };

    require('f-designation', 'ig-designation');
    require('f-dob', 'ig-dob');
    require('f-firstname', 'ig-firstname');
    require('f-lastname', 'ig-lastname');
    require('f-roll', 'ig-roll');
    require('f-dept', 'ig-dept');
    require('f-phone', 'ig-phone', (v) => /^\d{10}$/.test(v));
    require('f-email', 'ig-email', (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
    require('f-eventname', 'ig-eventname');
    require('f-slot', 'ig-slot');
    require('f-role', 'ig-role');

    return ok;
};

// Insert Record
$('reg-submit').addEventListener('click', async () => {
    if (!validate()) {
        // scroll to first error
        const firstError = document.querySelector('.input-group.error');
        if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
    }

    const record = {
        id: Date.now(),
        registeredAt: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
        designation: $('f-designation').value,
        dob: $('f-dob').value,
        first: $('f-firstname').value,
        last: $('f-lastname').value,
        roll: $('f-roll').value,
        dept: $('f-dept').value,
        phone: $('f-phone').value,
        email: $('f-email').value,
        eventname: $('f-eventname').value,
        slot: $('f-slot').value,
        role: $('f-role').value
    }

    registrations.push(record);
    showCard(registrations);

    fields.forEach((record) => {
        const field = $(record[0]);
        if (field) {
            field.value = "";
        }

        const inputGroup = $(record[1]);
        if (inputGroup) {
            inputGroup.classList.remove('error');
        }
    });
});

//Build & show registration card 
const showCard = () => {
    const section = $('reg-card-section');
    section.innerHTML = "";


    registrations.forEach((record) => {
        const card = document.createElement("div");
        card.className = "reg-card";
        card.style = "margin-top:12px;"
        card.innerHTML = `
                <div class="reg-card-header">
                    <div>
                    <h3>Registration Successful!</h3>
                    <p>Registered on ${record.registeredAt}</p>
                    </div>
                </div>

                <div class="reg-avatar-row">
                    <div>
                    <div class="reg-name">${record.designation} ${record.first} ${record.last}</div>
                    <span class="reg-role-badge">${record.eventname}</span>
                    </div>
                </div>

                <div class="reg-grid">
                    <div class="reg-field">
                    <span class="reg-field-label">Roll No.</span>
                    <span class="reg-field-value">${record.roll}</span>
                    </div>
                    <div class="reg-field">
                    <span class="reg-field-label">Department</span>
                    <span class="reg-field-value">${record.dept}</span>
                    </div>
                    <div class="reg-field">
                    <span class="reg-field-label">Date of Birth</span>
                    <span class="reg-field-value">${record.dob}</span>
                    </div>
                    <div class="reg-field">
                    <span class="reg-field-label">Phone</span>
                    <span class="reg-field-value">${record.phone}</span>
                    </div>
                    <div class="reg-field">
                    <span class="reg-field-label">Email</span>
                    <span class="reg-field-value">${record.email}</span>
                    </div>
                    <div class="reg-field">
                    <span class="reg-field-label">Time Slot</span>
                    <span class="reg-field-value">${record.slot}</span>
                    </div>
                    <div class="reg-field">
                    <span class="reg-field-label">Choosen Role</span>
                    <span class="reg-field-value">${record.role}</span>
                    </div>
                </div>
                <div class="CRUD-btn" style="display: flex; gap: 10px; margin-top:6px">
                <button class="delete-btn submit-btn" onclick="deleteRecord(${record.id})">Delete registration</button>
                <button class="edit-btn submit-btn" onclick="editRecord(${record.id})">Edit registration</button>
                </div>
               `;

        section.appendChild(card);
    });



    section.style.display = 'block';
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const editRecord = (id) => {
    const editrecord = registrations.find(record => record.id === id);

    if (editrecord) {
        $('f-designation').value = editrecord.designation;
        $('f-dob').value = editrecord.dob;
        $('f-firstname').value = editrecord.first;
        $('f-lastname').value = editrecord.last;
        $('f-roll').value = editrecord.roll;
        $('f-dept').value = editrecord.dept;
        $('f-phone').value = editrecord.phone;
        $('f-email').value = editrecord.email;
        $('f-eventname').value = editrecord.eventname;
        $('f-slot').value = editrecord.slot;
        $('f-role').value = editrecord.role;
    }

    registrations=registrations.filter(record => record.id !== id);
};


const deleteRecord = (id) => {
    registrations=registrations.filter(record => record.id !== id);
    showCard();
};
