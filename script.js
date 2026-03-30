// ===== Select elements =====
const form = document.querySelector('form');
const fruits = document.querySelector('.fruits');
const addBtn = form.querySelector('button');

// ===== Add description input =====
const descInput = document.createElement('input');
descInput.type = 'text';
descInput.id = 'description';
descInput.placeholder = 'Enter description';

form.insertBefore(descInput, addBtn);

// ===== Add fruit =====
form.addEventListener('submit', function (event) {
    event.preventDefault();

    const fruitName = document.getElementById('fruit-to-add').value;
    const description = document.getElementById('description').value;

    // Validation
    if (description === '') {
        alert('Please enter a description.');
        return;
    }

    // Create LI
    const li = document.createElement('li');
    li.className = 'fruit';

    li.appendChild(document.createTextNode(fruitName));

    // Delete button
    const dltBtn = document.createElement('button');
    dltBtn.textContent = 'X';
    dltBtn.className = 'delete-btn';

    // Edit button
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.className = 'edit-btn';

    // Description
    const p = document.createElement('p');
    p.textContent = description;
    p.style.fontStyle = 'italic';

    // Append all
    li.appendChild(dltBtn);
    li.appendChild(editBtn);
    li.appendChild(p);

    fruits.appendChild(li);

    form.reset();
});

// ===== Delete functionality =====
fruits.addEventListener('click', function (event) {
    if (event.target.classList.contains('delete-btn')) {
        const item = event.target.parentElement;
        fruits.removeChild(item);
    }
});

// ===== Filter (name + description) =====
const filter = document.getElementById('filter');

filter.addEventListener('keyup', function (event) {
    const text = event.target.value.toLowerCase();
    const items = document.getElementsByClassName('fruit');

    for (let i = 0; i < items.length; i++) {

        const name = items[i].firstChild.textContent.toLowerCase();

        const descTag = items[i].querySelector('p');
        const desc = descTag ? descTag.textContent.toLowerCase() : '';

        if (name.includes(text) || desc.includes(text)) {
            items[i].style.display = 'flex';
        } else {
            items[i].style.display = 'none';
        }
    }
});