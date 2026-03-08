document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.task-card');
    const dropzones = document.querySelectorAll('.task-list');

    // 1. Verificação de Prazos (Executa ao carregar)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    cards.forEach(card => {
        const deadlineStr = card.getAttribute('data-deadline');
        const deadlineDate = new Date(deadlineStr);
        deadlineDate.setHours(deadlineDate.getHours() + deadlineDate.getTimezoneOffset() / 60);

        if (deadlineDate <= today) {
            card.classList.add('overdue');
            const timeTag = card.querySelector('time');
            if (timeTag) timeTag.innerHTML += " ⚠️ ATRASADO";
        }

        // 2. Configuração de Arraste nos Cards
        card.addEventListener('dragstart', () => card.classList.add('is-dragging'));
        card.addEventListener('dragend', () => card.classList.remove('is-dragging'));
    });

    // 3. Configuração das Zonas de Drop
    dropzones.forEach(zone => {
        zone.addEventListener('dragover', (e) => {
            e.preventDefault(); // Permite o drop
            zone.classList.add('drag-over-column');
        });

        zone.addEventListener('dragleave', () => zone.classList.remove('drag-over-column'));

        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.classList.remove('drag-over-column');
            const draggingCard = document.querySelector('.is-dragging');
            if (draggingCard) zone.appendChild(draggingCard);
        });
    });
});