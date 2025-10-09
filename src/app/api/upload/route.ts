import { NextResponse } from 'next/server';
import axios from 'axios';
import { getApiKey } from '@/lib/firebase/settings';
import FormData from 'form-data';

export async function POST(request: Request) {
  try {
    const requestFormData = await request.formData();
    const imageFile = requestFormData.get('image') as File | null;

    if (!imageFile) {
      return NextResponse.json({ error: 'No image file provided.' }, { status: 400 });
    }

    const apiKey = await getApiKey('iili.io');
    if (!apiKey) {
      return NextResponse.json({ error: 'iili.io API key is not configured in settings.' }, { status: 500 });
    }

    const imageBuffer = Buffer.from(await imageFile.arrayBuffer());

    const form = new FormData();
    form.append('key', apiKey);
    form.append('image', imageBuffer, {
        filename: imageFile.name,
        contentType: imageFile.type,
    });
    
    const response = await axios.post('https://iili.io/api/upload', form, {
      headers: {
        ...form.getHeaders(),
      },
    });

    const imageUrl = response.data?.data?.url;
    if (imageUrl) {
      return NextResponse.json({ imageUrl });
    } else {
      console.error('iili.io response error:', response.data);
      return NextResponse.json({ error: 'Failed to upload image to iili.io. Check server logs.' }, { status: 500 });
    }
  } catch (error: any) {
    console.error('API Route Error:', error.response?.data || error.message);
    return NextResponse.json({ error: 'An internal server error occurred.' }, { status: 500 });
  }
}
