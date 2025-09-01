declare module "ml-cart" {
  export class DecisionTreeClassifier {
    constructor(options?: any);
    train(trainingSet: number[][], predictions: number[]): void;
    predict(dataset: number[][]): number[];
    toJSON(): any;
    static load(model: any): DecisionTreeClassifier;
  }
}
