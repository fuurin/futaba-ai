import { SSM } from "aws-sdk"

const ssm = new SSM()

export const getSSMParameter = async (name: string) => {
  const response = await ssm
    .getParameter({
      Name: name,
      WithDecryption: true,
    })
    .promise()

  return response.Parameter?.Value
}
