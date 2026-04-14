"use client";
import { Tab } from "react-bootstrap";

const StepperTabs = ({ steps, activeStep, onStepChange, children }) => {
  return (
    <Tab.Container activeKey={activeStep} onSelect={onStepChange}>
      <div className="stepper">
        {steps.map((step, index) => (
          <div
            key={step.key}
            className={`step-item ${activeStep === step.key ? "active" : ""} ${index === 0 ? "first" : index === steps.length - 1 ? "last" : "middle"
              }`}
            onClick={() => onStepChange(step.key)}
          >
            {step.title}
          </div>
        ))}
      </div>

      <Tab.Content>{children}</Tab.Content>

    </Tab.Container>
  );
};

export default StepperTabs;
