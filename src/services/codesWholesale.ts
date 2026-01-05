import axios from 'axios';

const CW_API_URL = process.env.CW_API_URL || 'https://sandbox.codeswholesale.com/v2';
const CLIENT_ID = process.env.CW_CLIENT_ID;
const CLIENT_SECRET = process.env.CW_CLIENT_SECRET;

let accessToken: string | null = null;
let tokenExpiresAt: number = 0;

interface CWAuthResponse {
    access_token: string;
    expires_in: number;
    token_type: string;
}

interface CWProduct {
    productId: string;
    name: string;
    platform: string;
    prices: {
        price: number;
        currency: string;
    }[];
    images: {
        image: string;
        format: string;
    }[];
    quantity: number;
}

export const codesWholesaleService = {
    async getAccessToken(): Promise<string> {
        if (accessToken && Date.now() < tokenExpiresAt) {
            return accessToken;
        }

        if (!CLIENT_ID || !CLIENT_SECRET) {
            throw new Error("CodesWholesale credentials not configured");
        }

        try {
            const response = await axios.post<CWAuthResponse>(
                `${CW_API_URL}/oauth/token`,
                new URLSearchParams({
                    grant_type: 'client_credentials',
                    client_id: CLIENT_ID,
                    client_secret: CLIENT_SECRET,
                }).toString(),
                {
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded',
                    },
                }
            );

            accessToken = response.data.access_token;
            // Set expiration 30 seconds before actual expiry to be safe
            tokenExpiresAt = Date.now() + (response.data.expires_in - 30) * 1000;
            return accessToken;
        } catch (error) {
            console.error("Failed to authenticate with CodesWholesale:", error);
            throw error;
        }
    },

    async getProducts(): Promise<CWProduct[]> {
        try {
            const token = await this.getAccessToken();
            const response = await axios.get(`${CW_API_URL}/products`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            return response.data.items || []; // Adjust based on actual API response structure
        } catch (error) {
            console.error("Failed to fetch products from CodesWholesale:", error);
            throw error;
        }
    },

    // Placeholder for real syncing logic
    async syncProductsToDb() {
        // Logic to fetch from CW and upsert into Prisma
    }
};
