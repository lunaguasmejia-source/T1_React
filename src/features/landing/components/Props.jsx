import React from 'react'

const people = [
  { id: 1, name: 'Katsuko Saruhashi', imageId: 'YfeOqp2', size: 150 },
  { id: 2, name: 'Aklilu Lemma', imageId: 'OKS67lh', size: 150 },
  { id: 3, name: 'Lin Lanying', imageId: '1bX5QH6', size: 150 },
]

// imgur: 's' = 90px, 'b' = 160px, 'l' = 640px
function getImageUrl(person, size = 's') {
  return 'https://i.imgur.com/' + person.imageId + size + '.jpg'
}

function Avatar({ person, size = 100 }) {
  // Pide una versión más grande de la imagen si el avatar es grande
  const imgurSize = size > 90 ? 'b' : 's'

  return (
    <img
      className="rounded-circle object-fit-cover"
      src={getImageUrl(person, imgurSize)}
      alt={person.name}
      style={{ width: size, height: size }}
    />
  )
}

export default function Profile() {
  return (
    <main className="container py-5">
      <div className="d-flex flex-wrap align-items-center justify-content-center gap-4">
        {people.map((person) => (
          <figure key={person.id} className="text-center m-0">
            <Avatar person={person} size={person.size} />
            <figcaption className="mt-2 small text-muted">{person.name}</figcaption>
          </figure>
        ))}
      </div>
    </main>
  )
}