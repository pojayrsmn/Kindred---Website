// Toggle Member Detail
function toggleMember(id) {
    const detail = document.getElementById(`detail-${id}`);
    const toggleBtn = document.getElementById(`toggle-${id}`);

    // Tutup semua detail dulu
    document.querySelectorAll('[id^="detail-"]').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('[id^="toggle-"]').forEach(btn => btn.textContent = '▼');

    // Buka detail yang diklik
    if (detail.classList.contains('hidden')) {
        detail.classList.remove('hidden');
        toggleBtn.textContent = '▲';
    } else {
        detail.classList.add('hidden');
        toggleBtn.textContent = '▼';
    }
}

// Toggle Help Dropdown (jika perlu klik, bukan hanya hover)
document.getElementById('help-dropdown-toggle').addEventListener('click', function(e) {
    e.stopPropagation();
    const dropdown = document.getElementById('help-dropdown');
    dropdown.classList.toggle('hidden');
});

// Tutup dropdown jika klik di luar
document.addEventListener('click', function(e) {
    const dropdown = document.getElementById('help-dropdown');
    const toggle = document.getElementById('help-dropdown-toggle');
    if (!toggle.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.classList.add('hidden');
    }
});