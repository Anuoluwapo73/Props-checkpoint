import playerDetails from "./players";
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Player from "./Player";

function PlayersList() {
  return (
    <Container>
      <Row>
        {playerDetails.map((player, index) => (
          <Col key={index} md={4}>
            <Player player={player} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default PlayersList;
