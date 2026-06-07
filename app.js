// Javascript for വീടിനൊരു സ്ഥലം Malayalam Real-Estate Platform (Simplified Land-Only Version)

document.addEventListener('DOMContentLoaded', () => {

    // --- State & Default Land Data (No Price) ---
    const defaultProperties = [
        {
            id: 'mock-1',
            title: 'റോഡ് സൗകര്യമുള്ള മികച്ച പ്ലോട്ട്',
            location: '📍 എടക്കര, നിലമ്പൂർ',
            details: '12 സെന്റ് സ്ഥലം | വഴി സൗകര്യം | വീടുപണിയാൻ അനുയോജ്യം',
            image: 'assets/images/kerala_land_1.png',
            contact: '9539166251'
        },
        {
            id: 'mock-2',
            title: 'ജലലഭ്യതയുള്ള കൃഷിഭൂമി / റബ്ബർ തോട്ടം',
            location: '📍 കരുളായി, നിലമ്പൂർ',
            details: '20 സെന്റ് സ്ഥലം | ജലലഭ്യത | ശാന്തമായ അന്തരീക്ഷം',
            image: 'assets/images/kerala_land_1.png',
            contact: '9539166251'
        },
        {
            id: 'mock-3',
            title: 'നിക്ഷേപത്തിന് അനുയോജ്യമായ പ്ലോട്ട്',
            location: '📍 ചന്തക്കുന്ന്, നിലമ്പൂർ',
            details: '8 സെന്റ് സ്ഥലം | ടൗൺ പരിധിയിൽ | ബസ് റൂട്ട് സൈഡ്',
            image: 'assets/images/kerala_land_1.png',
            contact: '9539166251'
        }
    ];

    let customProperties = JSON.parse(localStorage.getItem('uploadedProperties')) || [];
    let uploadedImageBase64 = null;

    // --- DOM Elements ---
    const header = document.querySelector('.main-header');
    const leadForm = document.getElementById('leadForm');
    const uploadForm = document.getElementById('uploadForm');
    const dropzone = document.getElementById('dropzone');
    const fileInput = document.getElementById('uploadFile');
    const dropzoneContent = document.getElementById('dropzoneContent');
    const previewContainer = document.getElementById('previewContainer');
    const imagePreview = document.getElementById('imagePreview');
    const btnRemoveImage = document.getElementById('btnRemoveImage');
    const listingsGrid = document.getElementById('listingsGrid');
    const toastContainer = document.getElementById('toastContainer');

    // --- Header Scroll Effect ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Drag-and-Drop / Click File Upload ---
    if (dropzone && fileInput) {
        ['dragenter', 'dragover'].forEach(eventName => {
            dropzone.addEventListener(eventName, (e) => {
                e.preventDefault();
                e.stopPropagation();
                dropzone.classList.add('dragover');
            }, false);
        });

        ['dragleave', 'drop'].forEach(eventName => {
            dropzone.addEventListener(eventName, (e) => {
                e.preventDefault();
                e.stopPropagation();
                dropzone.classList.remove('dragover');
            }, false);
        });

        dropzone.addEventListener('drop', (e) => {
            const dt = e.dataTransfer;
            const files = dt.files;
            if (files.length > 0) {
                fileInput.files = files;
                handleImageFile(files[0]);
            }
        });

        fileInput.addEventListener('change', () => {
            if (fileInput.files.length > 0) {
                handleImageFile(fileInput.files[0]);
            }
        });
        
        if (btnRemoveImage) {
            btnRemoveImage.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                resetImageUpload();
            });
        }
    }

    function handleImageFile(file) {
        if (!file.type.startsWith('image/')) {
            showToast('ദയവായി ഒരു ചിത്രം തിരഞ്ഞെടുക്കുക.', 'error');
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            showToast('ചിത്രത്തിന്റെ വലിപ്പം 5MB-ൽ താഴെയായിരിക്കണം.', 'error');
            return;
        }

        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onloadend = () => {
            uploadedImageBase64 = reader.result;
            imagePreview.src = uploadedImageBase64;
            dropzoneContent.classList.add('hidden');
            previewContainer.classList.remove('hidden');
            fileInput.required = false;
        };
    }

    function resetImageUpload() {
        fileInput.value = '';
        uploadedImageBase64 = null;
        imagePreview.src = '';
        dropzoneContent.classList.remove('hidden');
        previewContainer.classList.add('hidden');
        fileInput.required = true;
    }

    // --- Toast Notifications ---
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        const toastText = document.createElement('span');
        toastText.innerText = message;
        
        const toastClose = document.createElement('span');
        toastClose.className = 'toast-close';
        toastClose.innerHTML = '✕';
        toastClose.onclick = () => {
            toast.remove();
        };

        toast.appendChild(toastText);
        toast.appendChild(toastClose);
        toastContainer.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'slideIn 0.3s ease reverse forwards';
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 4000);
    }

    // --- Lead Form Submit ---
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('leadName').value;
            const phone = document.getElementById('leadPhone').value;
            const location = document.getElementById('leadLocation').value;

            if (!name || !phone || !location) {
                showToast('ദയവായി എല്ലാ വിവരങ്ങളും നൽകുക.', 'error');
                return;
            }

            console.log('Lead Submitted:', { name, phone, location });
            showToast('നിങ്ങളുടെ ആവശ്യം വിജയകരമായി സമർപ്പിച്ചു. ഞങ്ങൾ ഉടൻ ബന്ധപ്പെടാം!', 'success');
            leadForm.reset();
        });
    }

    // --- Seller Property Upload Submit (No Price) ---
    if (uploadForm) {
        uploadForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const location = document.getElementById('uploadLocation').value;
            const contact = document.getElementById('uploadContact').value;

            if (!uploadedImageBase64) {
                showToast('ദയവായി വസ്തുവിന്റെ ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യുക.', 'error');
                return;
            }

            const newProperty = {
                id: 'custom-' + Date.now(),
                title: 'വിൽപ്പനയ്ക്കുള്ള പുതിയ പ്ലോട്ട്',
                location: `📍 ${location}`,
                details: 'വില്പനയ്ക്ക് സജ്ജമായ പുതിയ പ്ലോട്ട് | മികച്ച ലൊക്കേഷൻ',
                image: uploadedImageBase64,
                contact: contact
            };

            customProperties.unshift(newProperty);
            localStorage.setItem('uploadedProperties', JSON.stringify(customProperties));

            showToast('സ്ഥലത്തിന്റെ വിവരങ്ങൾ അപ്‌ലോഡ് ചെയ്തു!', 'success');
            
            renderProperties();
            uploadForm.reset();
            resetImageUpload();
        });
    }

    // --- Render Properties (No Price) ---
    function renderProperties() {
        if (!listingsGrid) return;
        
        listingsGrid.innerHTML = '';
        const allProperties = [...customProperties, ...defaultProperties];
        
        allProperties.forEach(prop => {
            const card = document.createElement('div');
            card.className = 'property-card';
            
            const whatsappText = encodeURIComponent(`ഹലോ, ${prop.location} ലൊക്കേഷനിലുള്ള ${prop.title}യേക്കുറിച്ച് അറിയാൻ താത്പര്യമുണ്ട്.`);
            const whatsappUrl = `https://wa.me/91${prop.contact}?text=${whatsappText}`;
            
            card.innerHTML = `
                <div class="property-image-wrapper">
                    <img src="${prop.image}" alt="${prop.title}" class="property-image">
                </div>
                <div class="property-info">
                    <span class="property-loc">${prop.location}</span>
                    <h3 class="property-title">${prop.title}</h3>
                    <p class="property-details">${prop.details}</p>
                    <a href="${whatsappUrl}" target="_blank" class="btn btn-green btn-block">
                        <span>💬 അന്വേഷിക്കുക</span>
                    </a>
                </div>
            `;
            listingsGrid.appendChild(card);
        });
    }

    // --- Initial Execution ---
    renderProperties();
});
