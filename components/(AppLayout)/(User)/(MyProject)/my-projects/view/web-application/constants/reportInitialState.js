// reportInitialState.js

export const createEmptyObservation = (obsNumber) => ({
    id: Date.now(),
    number: obsNumber,
    title: "",
    severity: "",
    status: "",
    cwe: "",
    ease: "",
    abstract: "",
    impact: "",
    url: "",
    parameter: "",
    recommendation: "",
    reference: "",
    new_repeat: ""
});

export const createEmptyPOC = (obsNumber) => ({
    id: Date.now() + Math.random(),
    number: obsNumber,
    title: "",
    description: "",
    url: "",
    figureTitle: "",
    imageUrl: "",
    imageName: "",
});