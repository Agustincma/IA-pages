import React from 'react';
import './Cards.css';

const Cards = () => {
  const cardData = [
    {
      id: 1,
      title: "Card 1",
      description: "Description for card 1",
      image: "src/assets/images/_ (1).jpeg"
    },
    {
      id: 2,
      title: "Card 2",
      description: "Description for card 2",
      image: "src/assets/images/_ (1).jpeg"
    },
    {
      id: 3,
      title: "Card 3",
      description: "Description for card 3",
      image: "src/assets/images/_ (1).jpeg"
    },
    {
      id: 4,
      title: "Card 4",
      description: "Description for card 4",
      image: "src/assets/images/_ (1).jpeg"
    },
    {
      id: 5,
      title: "Card 5",
      description: "Description for card 5",
      image: "src/assets/images/_ (1).jpeg"
    },
    {
      id: 6,
      title: "Card 6",
      description: "Description for card 6",
      image: "src/assets/images/_ (1).jpeg"
    }
  ];

  return (
    <section className="cards-section">
      <div className="cards-container">
        {cardData.map((card) => (
          <div key={card.id} className="card">
            <img src={card.image} alt={card.title} className="card-image" />
            <div className="card-content">
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Cards;
