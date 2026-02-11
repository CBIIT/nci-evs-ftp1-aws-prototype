const { S3Client, ListObjectsV2Command } = require("@aws-sdk/client-s3");

module.exports.handler = async (event) => {

    const bucketName = process.env.BUCKET_NAME; // Set as environment variable
    const folderPrefix = event.queryStringParameters?.folder || ""; // Get folder from query string

    const s3Client = new S3Client({ region: 'us-east-1' });


    try {
        // List objects within the specified folder prefix
        const listParams = {
            Bucket: bucketName,
            Prefix: folderPrefix,
            Delimiter: '/'
        };
        const listCommand = new ListObjectsV2Command(listParams);
        const listResponse = await s3Client.send(listCommand);

        const headers = (process.env.CORS) ?
            {
                "Content-Type": "application/json",
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token",
                "Access-Control-Allow-Methods": "GET,OPTIONS"
            } :
            { "Content-Type": "application/json" }
        ;

        return {
            statusCode: 200,
            headers: headers,
            body: JSON.stringify((listResponse) ? listResponse : {}),
        };
    } catch (error) {
        console.error("Error reading S3 folder:", error);
        return {
            statusCode: 500,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: "Failed to read S3 folder content", error: error.message }),
        };
    }
};
