const contactDiv = document.createElement('div');

// Initialize localStorage with default data if empty
function initializeLocalStorage() {
    if (!localStorage.getItem('contacts')) {
        // Load default data from contacts.json and store in localStorage
        fetch('../contacts.json')
            .then(response => response.json())
            .then(data => {
                localStorage.setItem('contacts', JSON.stringify(data));
                console.log('Initialized localStorage with default contacts');
            })
            .catch(error => {
                console.error('Error loading default contacts:', error);
                localStorage.setItem('contacts', JSON.stringify([]));
            });
    }
}

// Reusable function to fetch contacts from localStorage
function fetchContacts() {
    return new Promise((resolve) => {
        const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
        console.log('Fetched contacts from localStorage:', contacts);
        resolve(contacts);
    });
}

// Function to save contacts to localStorage
function saveContacts(contacts) {
    localStorage.setItem('contacts', JSON.stringify(contacts));
    console.log('Saved contacts to localStorage:', contacts);
}

// Initialize localStorage on page load
initializeLocalStorage();

document.getElementById('viewContactsBtn').addEventListener('click', function() {
    fetchContacts().then(data => {
        displayContacts(data);
    });
});

// Search functionality
document.getElementById('searchContactBtn').addEventListener('click', function() {
    const searchContainer = document.querySelector('.search-container');
    searchContainer.style.display = 'block';
    
    // Hide other containers
    document.querySelector('.add-container').style.display = 'none';
    document.querySelector('.update-container').style.display = 'none';
    document.querySelector('.delete-container').style.display = 'none';
});

document.getElementById('performSearchBtn').addEventListener('click', function() {
    const searchTerm = document.getElementById('searchInput').value.trim();
    if (searchTerm) {
        searchContacts(searchTerm);
    } else {
        alert('Please enter a search term');
    }
});

document.getElementById('clearSearchBtn').addEventListener('click', function() {
    document.getElementById('searchInput').value = '';
    const searchContainer = document.querySelector('.search-container');
    searchContainer.style.display = 'none';
    
    // Clear the displayed contacts
    const existingList = document.getElementById('contactsList');
    if (existingList) {
        existingList.remove();
    }
});

// Add Contact functionality
document.getElementById('addContactBtn').addEventListener('click', function() {
    const addContainer = document.querySelector('.add-container');
    addContainer.style.display = 'block';
    
    // Hide other containers
    document.querySelector('.search-container').style.display = 'none';
    document.querySelector('.update-container').style.display = 'none';
    document.querySelector('.delete-container').style.display = 'none';
});

document.getElementById('performAddBtn').addEventListener('click', function() {
    const name = document.getElementById('addNameInput').value.trim();
    const phone = document.getElementById('addPhoneInput').value.trim();
    
    if (name && phone) {
        addContact(name, phone);
    } else {
        alert('Please enter both name and phone number');
    }
});

document.getElementById('cancelAddBtn').addEventListener('click', function() {
    document.getElementById('addNameInput').value = '';
    document.getElementById('addPhoneInput').value = '';
    document.querySelector('.add-container').style.display = 'none';
});

// Update Contact functionality
document.getElementById('updateContactBtn').addEventListener('click', function() {
    const updateContainer = document.querySelector('.update-container');
    updateContainer.style.display = 'block';
    
    // Hide other containers
    document.querySelector('.search-container').style.display = 'none';
    document.querySelector('.add-container').style.display = 'none';
    document.querySelector('.delete-container').style.display = 'none';
});

document.getElementById('performUpdateBtn').addEventListener('click', function() {
    const id = document.getElementById('updateIdInput').value.trim();
    const name = document.getElementById('updateNameInput').value.trim();
    const phone = document.getElementById('updatePhoneInput').value.trim();
    
    if (id && name && phone) {
        updateContact(parseInt(id), name, phone);
    } else {
        alert('Please enter ID, name, and phone number');
    }
});

document.getElementById('cancelUpdateBtn').addEventListener('click', function() {
    document.getElementById('updateIdInput').value = '';
    document.getElementById('updateNameInput').value = '';
    document.getElementById('updatePhoneInput').value = '';
    document.querySelector('.update-container').style.display = 'none';
});

// Delete Contact functionality
document.getElementById('deleteContactBtn').addEventListener('click', function() {
    const deleteContainer = document.querySelector('.delete-container');
    deleteContainer.style.display = 'block';
    
    // Hide other containers
    document.querySelector('.search-container').style.display = 'none';
    document.querySelector('.add-container').style.display = 'none';
    document.querySelector('.update-container').style.display = 'none';
});

document.getElementById('performDeleteBtn').addEventListener('click', function() {
    const id = document.getElementById('deleteIdInput').value.trim();
    
    if (id) {
        deleteContact(parseInt(id));
    } else {
        alert('Please enter a contact ID');
    }
});

document.getElementById('cancelDeleteBtn').addEventListener('click', function() {
    document.getElementById('deleteIdInput').value = '';
    document.querySelector('.delete-container').style.display = 'none';
});

function addContact(name, phone) {
    fetchContacts().then(contacts => {
        // Find the highest ID and increment by 1
        const maxId = contacts.length > 0 ? Math.max(...contacts.map(c => c.id)) : 0;
        const newContact = {
            id: maxId + 1,
            name: name,
            phone: phone
        };
        
        // Add new contact to the array
        contacts.push(newContact);
        
        // Save to localStorage
        saveContacts(contacts);
        
        console.log('New contact added:', newContact);
        console.log('Updated contacts:', contacts);
        
        // Display updated contacts
        displayContacts(contacts);
        
        // Clear form and hide container
        document.getElementById('addNameInput').value = '';
        document.getElementById('addPhoneInput').value = '';
        document.querySelector('.add-container').style.display = 'none';
        
        alert('Contact added successfully!');
    });
}

function updateContact(id, name, phone) {
    fetchContacts().then(contacts => {
        const contactIndex = contacts.findIndex(contact => contact.id === id);
        
        if (contactIndex !== -1) {
            // Update the contact
            const oldContact = { ...contacts[contactIndex] };
            contacts[contactIndex] = {
                id: id,
                name: name,
                phone: phone
            };
            
            // Save to localStorage
            saveContacts(contacts);
            
            console.log('Contact updated:', oldContact, '→', contacts[contactIndex]);
            console.log('Updated contacts:', contacts);
            
            // Display updated contacts
            displayContacts(contacts);
            
            // Clear form and hide container
            document.getElementById('updateIdInput').value = '';
            document.getElementById('updateNameInput').value = '';
            document.getElementById('updatePhoneInput').value = '';
            document.querySelector('.update-container').style.display = 'none';
            
            alert(`Contact with ID ${id} updated successfully!`);
        } else {
            alert(`Contact with ID ${id} not found!`);
        }
    });
}

function deleteContact(id) {
    fetchContacts().then(contacts => {
        const contactIndex = contacts.findIndex(contact => contact.id === id);
        
        if (contactIndex !== -1) {
            // Remove the contact from the array
            const deletedContact = contacts.splice(contactIndex, 1)[0];
            
            // Save to localStorage
            saveContacts(contacts);
            
            console.log('Contact deleted:', deletedContact);
            console.log('Updated contacts:', contacts);
            
            // Display updated contacts
            displayContacts(contacts);
            
            // Clear form and hide container
            document.getElementById('deleteIdInput').value = '';
            document.querySelector('.delete-container').style.display = 'none';
            
            alert(`Contact with ID ${id} deleted successfully!`);
        } else {
            alert(`Contact with ID ${id} not found!`);
        }
    });
}

function searchContacts(searchTerm) {
    fetchContacts().then(data => {
        // Filter the data using .filter()
        const filteredContacts = data.filter(contact => {
            const nameMatch = contact.name.toLowerCase().includes(searchTerm.toLowerCase());
            const phoneMatch = contact.phone.includes(searchTerm);
            return nameMatch || phoneMatch;
        });
        
        console.log('Filtered contacts:', filteredContacts);
        displayContacts(filteredContacts);
    });
}

function displayContacts(contacts) {
    // Remove existing contacts list if it exists
    const existingList = document.getElementById('contactsList');
    if (existingList) {
        existingList.remove();
    }
    
    // Create new container
    const contactsContainer = document.createElement('div');
    contactsContainer.id = 'contactsList';
    
    contacts.forEach(contact => {
        const contactElement = document.createElement('div');
        contactElement.classList.add('contact');
        contactElement.innerHTML = `
            <h3> ${contact.id} | Name: ${contact.name}| Phone: ${contact.phone}</h3>
            
        `;
        contactsContainer.appendChild(contactElement);
    });
    
    // Add to page
    document.body.appendChild(contactsContainer);
}

