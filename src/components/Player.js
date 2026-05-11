import React from "react";

import { Card, Button } from "react-bootstrap";

function Player({ name, team, nationality, jerseyNumber, age, image }) {
  return (
    <Card
      style={{
        width: "20rem",
        borderRadius: "20px",
        overflow: "hidden",
        boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
        transition: "0.3s",
      }}
      className="m-3"
    >
      <Card.Img
        variant="top"
        src={image}
        style={{
          height: "300px",
          objectFit: "cover",
        }}
      />

      <Card.Body
        style={{
          backgroundColor: "#1f2937",
          color: "white",
        }}
      >
        <Card.Title
          style={{
            fontSize: "1.5rem",
            fontWeight: "bold",
          }}
        >
          {name}
        </Card.Title>

        <Card.Text>
          <strong>Team:</strong> {team}
        </Card.Text>

        <Card.Text>
          <strong>Nationality:</strong> {nationality}
        </Card.Text>

        <Card.Text>
          <strong>Jersey Number:</strong> #{jerseyNumber}
        </Card.Text>

        <Card.Text>
          <strong>Age:</strong> {age}
        </Card.Text>

        <Button variant="warning">View Profile</Button>
      </Card.Body>
    </Card>
  );
}

Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  image: "https://via.placeholder.com/300",
};

export default Player;
