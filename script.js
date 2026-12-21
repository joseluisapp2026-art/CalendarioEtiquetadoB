
        const MONTHS_TO_SHOW = [
            { year: 2026, month: 9 },  // Octubre 2026
            { year: 2026, month: 10 }, // Noviembre 2026
            { year: 2026, month: 11 }, // Diciembre 2026
            { year: 2027, month: 0 },  // Enero 2027
            { year: 2027, month: 1 },  // Febrero 2027
            { year: 2027, month: 2 },  // Marzo 2027
            { year: 2027, month: 3 },  // Abril 2027
            { year: 2027, month: 4 },  // Mayo 2027
            { year: 2027, month: 5 },  // Junio 2027
            { year: 2027, month: 6 },  // Julio 2027
            { year: 2027, month: 7 },  // Agosto 2027
            { year: 2027, month: 8 },  // Septiembre 2027
            { year: 2027, month: 9 },  // Octubre 2027
            { year: 2027, month: 10 }, // Noviembre 2027
            { year: 2027, month: 11 }  // Diciembre 2027
        ];

        const IMAGE_SHIFTS = {
            '2026-10': {
                1:'l', 2:'a', 3:'a', 4:'r', 5:'a', 6:'a', 7:'n', 8:'n', 9:'c', 10:'c',
                11:'c', 12:'r', 13:'c', 14:'a', 15:'a', 16:'n', 17:'a', 18:'o', 19:'n', 20:'n',
                21:'l', 22:'l', 23:'d', 24:'a', 25:'o', 26:'a', 27:'a', 28:'n', 29:'n', 30:'c', 31:'c'
            },
            '2026-11': {
                1:'c', 2:'c', 3:'c', 4:'d', 5:'d', 6:'n', 7:'n', 8:'o', 9:'n', 10:'n',
                11:'l', 12:'l', 13:'d', 14:'a', 15:'o', 16:'r', 17:'a', 18:'n', 19:'n', 20:'c',
                21:'c', 22:'c', 23:'c', 24:'c', 25:'d', 26:'d', 27:'n', 28:'n', 29:'o', 30:'n'
            },
            '2026-12': {
                1:'n', 2:'l', 3:'l', 4:'d', 5:'a', 6:'o', 7:'d', 8:'d', 9:'n', 10:'n',
                11:'c', 12:'r', 13:'c', 14:'c', 15:'c', 16:'d', 17:'d', 18:'n', 19:'n', 20:'o',
                21:'n', 22:'n', 23:'l', 24:'l', 25:'r', 26:'d', 27:'o', 28:'d', 29:'d', 30:'n', 31:'n'
            },
            '2027-01': {
                1:'c', 2:'c', 3:'c', 4:'c', 5:'c', 6:'d', 7:'d', 8:'n', 9:'n', 10:'o',
                11:'n', 12:'n', 13:'l', 14:'l', 15:'a', 16:'a', 17:'o', 18:'a', 19:'a', 20:'n',
                21:'n', 22:'c', 23:'c', 24:'c', 25:'c', 26:'c', 27:'d', 28:'d', 29:'n', 30:'n', 31:'o'
            },
            '2027-02': {
                1:'n', 2:'n', 3:'l', 4:'l', 5:'a', 6:'a', 7:'o', 8:'a', 9:'a', 10:'n',
                11:'n', 12:'c', 13:'c', 14:'c', 15:'c', 16:'c', 17:'d', 18:'d', 19:'n', 20:'n',
                21:'o', 22:'n', 23:'n', 24:'l', 25:'l', 26:'d', 27:'d', 28:'o'
            },
            '2027-03': {
                1:'d', 2:'d', 3:'n', 4:'n', 5:'c', 6:'c', 7:'o', 8:'c', 9:'c', 10:'d',
                11:'d', 12:'n', 13:'n', 14:'o', 15:'n', 16:'n', 17:'l', 18:'l', 19:'d', 20:'d',
                21:'o', 22:'d', 23:'d', 24:'n', 25:'s', 26:'s', 27:'s', 28:'c', 29:'c', 30:'c', 31:'d'
            },
            '2027-04': {
                1:'d', 2:'n', 3:'n', 4:'o', 5:'n', 6:'n', 7:'l', 8:'l', 9:'d', 10:'d',
                11:'o', 12:'d', 13:'d', 14:'n', 15:'n', 16:'c', 17:'c', 18:'c', 19:'c', 20:'c',
                21:'d', 22:'d', 23:'n', 24:'n', 25:'o', 26:'n', 27:'n', 28:'l', 29:'l', 30:'d'
            },
            '2027-05': {
                1:'d', 2:'o', 3:'n', 4:'n', 5:'n', 6:'n', 7:'c', 8:'c', 9:'c', 10:'c',
                11:'c', 12:'d', 13:'d', 14:'n', 15:'n', 16:'o', 17:'n', 18:'n', 19:'l', 20:'l',
                21:'d', 22:'d', 23:'o', 24:'a', 25:'a', 26:'n', 27:'n', 28:'c', 29:'c', 30:'c', 31:'c'
            },
            '2027-06': {
                1:'c', 2:'d', 3:'d', 4:'n', 5:'n', 6:'o', 7:'n', 8:'n', 9:'l', 10:'l',
                11:'d', 12:'d', 13:'o', 14:'a', 15:'a', 16:'n', 17:'n', 18:'c', 19:'c', 20:'c',
                21:'c', 22:'c', 23:'a', 24:'a', 25:'n', 26:'n', 27:'o', 28:'n', 29:'n', 30:'l'
            }
        };

        const FIXED_HOLIDAYS = {
            '01-01': 'Año Nuevo',
            '01-06': 'Epifanía del Señor (Reyes)',
            '02-05': 'Día de la Constitución',
            '05-01': 'Día del Trabajo',
            '09-16': 'Día de la Independencia',
            '11-20': 'Revolución Mexicana',
            '12-12': 'Día de la Virgen de Guadalupe',
            '12-25': 'Navidad'
        };

        const SPECIAL_HOLIDAYS = {
            '2027-03-25': 'Jueves Santo',
            '2027-03-26': 'Viernes Santo',
            '2027-03-27': 'Sábado de Gloria'
        };

        function getNthMonday(year, monthIndex, nth) {
            const first = new Date(year, monthIndex, 1);
            const offset = (8 - first.getDay()) % 7;
            return 1 + offset + (nth - 1) * 7;
        }

        function getHolidaysForMonth(year, monthIndex) {
            const map = new Map();
            for (const [md, name] of Object.entries(FIXED_HOLIDAYS)) {
                const [m, d] = md.split('-').map(Number);
                if (m - 1 === monthIndex) map.set(d, name);
            }
            if (monthIndex === 1) map.set(getNthMonday(year, 1, 1), 'Constitución (Descanso oficial)');
            if (monthIndex === 2) map.set(getNthMonday(year, 2, 3), 'Natalicio de Benito Juárez');
            if (monthIndex === 10) map.set(getNthMonday(year, 10, 3), 'Revolución (Descanso oficial)');

            for (const [ymd, name] of Object.entries(SPECIAL_HOLIDAYS)) {
                const [y, m, d] = ymd.split('-').map(Number);
                if (y === year && m - 1 === monthIndex) map.set(d, name);
            }
            return map;
        }

        function renderAll() {
            const container = document.getElementById('monthsContainer');
            const today = new Date();
            const todayKey = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
            container.innerHTML = '';

            MONTHS_TO_SHOW.forEach(({ year, month }) => {
                const col = document.createElement('div');
                col.className = 'col-12 col-md-6 col-lg-4';

                const firstDay = new Date(year, month, 1).getDay();
                const daysInMonth = new Date(year, month + 1, 0).getDate();
                const monthName = new Date(year, month, 1).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
                const shiftKey = `${year}-${String(month + 1).padStart(2, '0')}`;
                const holidaysMap = getHolidaysForMonth(year, month);
                const startOffset = (firstDay + 6) % 7;

                let daysHtml = '';
                for (let i = 0; i < startOffset; i++) {
                    daysHtml += '<div class="day-box empty"></div>';
                }

                for (let d = 1; d <= daysInMonth; d++) {
                    const code = IMAGE_SHIFTS[shiftKey]?.[d] || 'l';
                    const isHoliday = holidaysMap.has(d);
                    const isToday = `${year}-${month}-${d}` === todayKey;
                    const classes = ['day-box', `shift-${code}`];
                    if (isHoliday) classes.push('holiday');
                    if (isToday) classes.push('today');

                    const titleAttr = isHoliday ? `title="${holidaysMap.get(d)}"` : '';
                    daysHtml += `<div class="${classes.join(' ')}" ${titleAttr}>${d}</div>`;
                }

                const holidayLines = [...holidaysMap.entries()]
                    .sort((a, b) => a[0] - b[0])
                    .map(([d, name]) => {
                        const mShort = new Date(year, month, d).toLocaleDateString('es-ES', { month: 'long' });
                        return `<div><span class="h-date">${d} de ${mShort}</span> <span class="h-name">– ${name}</span></div>`;
                    })
                    .join('');

                col.innerHTML = `
                    <div class="month-card">
                        <div class="month-title">${monthName}</div>
                        <div class="weekdays-row">
                            <div class="weekday">Lun</div>
                            <div class="weekday">Mar</div>
                            <div class="weekday">Mié</div>
                            <div class="weekday">Jue</div>
                            <div class="weekday">Vie</div>
                            <div class="weekday">Sáb</div>
                            <div class="weekday">Dom</div>
                        </div>
                        <div class="days-grid">${daysHtml}</div>
                        <div class="month-holidays">
                            ${holidayLines || '<span class="text-muted">Sin días festivos</span>'}
                        </div>
                    </div>
                `;
                container.appendChild(col);
            });

            const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
            for (let offset = 0; offset <= 370; offset++) {
                const c = new Date(start.getFullYear(), start.getMonth(), start.getDate() + offset);
                const hMap = getHolidaysForMonth(c.getFullYear(), c.getMonth());
                if (hMap.has(c.getDate())) {
                    const label = offset === 0 ? 'Hoy' : offset === 1 ? 'Mañana' : `en ${offset} días`;
                    document.getElementById('nextHolidayBadge').textContent = `Próximo festivo: ${hMap.get(c.getDate())} (${label})`;
                    break;
                }
            }
        }

        renderAll();
  
