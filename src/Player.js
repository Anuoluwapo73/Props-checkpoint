import React from "react";
import playerDetails from "./players";
import { Card } from "react-bootstrap";

function Player({ player }) {
  const { name, team, nationality, jerseyNumber, age, image } = player;
  return (
    <div style={{
        display:"flex",
        flexDirection:"row"
    }}>
      <Card
        style={{
          width: "350px",
          margin: "1rem",
          display: "flex",
          flexDirection: "column",
          gap: "5px",
          backgroundColor: "lightgrey",
          borderRadius: "20px",
          border: "2px solid black",
          paddingBottom: "15px",
        }}
      >
        <Card.Img variant="top" src={image} alt={name} />
        <Card.Body>
          <Card.Title
            style={{ fontSize: "2rem", fontWeight: "600", textAlign: "center" }}
          >
            {name}
          </Card.Title>
          <Card.Text
            style={{
              fontSize: "1.4rem",
              margin: "0 auto",
              textAlign: "center",
            }}
          >
            <strong>Team:</strong> {team} <br />
            <strong>Nationality:</strong> {nationality} <br />
            <strong>Jersey Number:</strong> {jerseyNumber} <br />
            <strong>Age:</strong> {age} <br />
          </Card.Text>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Player;
