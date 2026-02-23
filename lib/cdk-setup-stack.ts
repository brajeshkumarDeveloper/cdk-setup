import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';

import { Code, Function, Runtime } from 'aws-cdk-lib/aws-lambda';
import { join } from 'path';

export class CdkSetupStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const handler = new Function(this, 'HelloWorldHandler', {
      runtime: Runtime.NODEJS_LATEST,
      memorySize: 512,
      handler: 'helloworld.handler',
      code: Code.fromAsset(join(__dirname, '../lambdas'))
    });
  }
}