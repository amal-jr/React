export const environment = {
    production: process.env.NODE_ENV === 'production',
    idpIssuer: 'https://edc-backend-api-b9hnhbeyfkdqgyhu.northcentralus-01.azurewebsites.net',
    clientId: 'solve-web',
    RedirectUris: "http://localhost:4200/callback",
    PostLogoutRedirectUris: "http://localhost:4200",
    // RedirectUris: "https://edc-dev-web.azurewebsites.net/callback",
    // PostLogoutRedirectUris: "https://edc-dev-web.azurewebsites.net",
    apiUri: 'https://edc-backend-api-b9hnhbeyfkdqgyhu.northcentralus-01.azurewebsites.net',
    notificationHubUri: '/api/hubs',
    baseUrl: 'http://localhost:4200',
    // baseUrl: 'https://edc-dev-web.azurewebsites.net',
};
