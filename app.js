const container = document.querySelector('#scills')

const skills = [
    {type: 'js', titles: 'Выучить JavaScript', done: true},
    {type: 'git', titles: 'Попрактиковаться с Git', done: false},
    {type: 'react', titles: 'Изучить React', done: false},
    {type: 'node', titles: 'Понять NodeJS', done: false},
    {type: 'job', titles: 'Устроиться на работу', done: false},
]

function render() {
    let html = ''

    for (let i = 0; i < skills.length; i++) {
        html += toHTML(skills[i])
    }

    container.innerHTML = skills.map(toHTML).join('')
}

function toHTML(skill) {
    const checked = skill.done ? 'checked' : ''
    return `
         <li data-tipe="${skill.tipe}">
            <label>
                <input type="checkbox" ${checked} />
                ${skill.title}
            </label>
        </li>
    `
}

render()