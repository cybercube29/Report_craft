"use client";
import { Tab, Card } from "react-bootstrap";

const StepperTabs = ({ steps, activeStep, onStepChange, children }) => {
  return (
    <Tab.Container activeKey={activeStep} onSelect={onStepChange}>
      <Card className="m-0 p-0 border-0 shadow-0">
        <div className="stepper d-flex">
          {steps.map((step, index) => (
            <div
              key={step.key}
              className={`step-item ${activeStep === step.key ? "active" : ""
                } ${index === 0 ? "first" : index === steps.length - 1 ? "last" : "middle"}`}
              style={{ width: `${100 / steps.length}%` }}
              onClick={() => onStepChange(step.key)}
            >
              {step.title}
            </div>
          ))}
        </div>

        <Tab.Content className="m-0 p-0">{children}</Tab.Content>
      </Card>
    </Tab.Container>
  );
};

export default StepperTabs;
