 const filterBtns = document.querySelectorAll('.filter-btn');
        const productItems = document.querySelectorAll('.product-item');

        filterBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                // 1. Remove 'active' class from all buttons
                filterBtns.forEach(b => b.classList.remove('active'));
                // 2. Add 'active' class to clicked button
                btn.classList.add('active');

                // 3. Get the filter value (e.g., 'spices', 'all')
                const filterValue = btn.getAttribute('data-filter');

                // 4. Loop through all products to show/hide
                productItems.forEach((item) => {
                    if (filterValue === 'all' || item.classList.contains(filterValue)) {
                        // Show item
                        item.classList.remove('d-none');
                        item.classList.add('d-block');
                        // Add a small animation effect
                        item.style.animation = "fadeIn 0.5s ease-in";
                    } else {
                        // Hide item
                        item.classList.remove('d-block');
                        item.classList.add('d-none');
                    }
                });
            });
        });

        // Add CSS animation for smooth filtering
        const style = document.createElement('style');
        style.innerHTML = `
            @keyframes fadeIn {
                0% { opacity: 0; transform: translateY(20px); }
                100% { opacity: 1; transform: translateY(0); }
            }
        `;
        document.head.appendChild(style);