import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

export async function GET() {
  const headshot = await readFile(
    path.join(
      process.cwd(),
      'src/assets/images/kelly-baker-curry-headshot.jpg',
    ),
  );
  const src = `data:image/jpeg;base64,${headshot.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: '#f5f0e8',
          color: '#2e2b26',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            width: 760,
            padding: 72,
          }}
        >
          <div style={{ fontSize: 28, color: '#735a43' }}>
            Therapy in Fort Thomas, Kentucky
          </div>
          <div style={{ fontSize: 72, lineHeight: 1.1, marginTop: 24 }}>
            Kelly Baker Curry
          </div>
          <div style={{ fontSize: 32, marginTop: 20 }}>MSW, MEd, LCSW</div>
          <div style={{ fontSize: 26, marginTop: 44, color: '#5f5a54' }}>
            Individuals, couples, families and co-parents. Licensed in Kentucky
            and Ohio.
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt=""
          width={440}
          height={630}
          style={{ objectFit: 'cover', objectPosition: 'center top' }}
        />
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
