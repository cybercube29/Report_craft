"use client";

import { Fragment } from 'react';
import { Card } from 'react-bootstrap';

const SpkMedicalcard = ({ price, title, cardClass, bodyClass, svgIcon }) => {
    return (
        <Fragment>
            <Card className={`custom-card ${cardClass}`}>
                <Card.Body className={bodyClass}>
                    <div>
                        <h5 className="mb-1">{price}</h5>
                        <div className="fw-medium op-7">{title}</div>
                    </div>
                    {svgIcon}
                </Card.Body>
            </Card>
        </Fragment>
    );
};

export default SpkMedicalcard;
