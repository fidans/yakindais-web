import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const COLORS = {
  navy: "#062F5F",
  turquoise: "#23B5C2",
  orange: "#FF711C",
  background: "#F4F7F8",
  white: "#FFFFFF",
  text: "#132238",
  muted: "#637381",
};

function BrandLogo() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* Logo simgesi */}
      <svg
        width="145"
        height="145"
        viewBox="0 0 180 160"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Hareket çizgileri */}
        <rect x="2" y="52" width="55" height="9" rx="5" fill={COLORS.turquoise} />
        <rect x="17" y="68" width="47" height="9" rx="5" fill={COLORS.turquoise} />
        <circle cx="10" cy="89" r="7" fill={COLORS.orange} />
        <rect x="22" y="84" width="47" height="9" rx="5" fill={COLORS.turquoise} />

        {/* Konum işareti */}
        <path
          d="M120 5C84 5 61 30 61 63C61 101 120 145 120 145C120 145 179 101 179 63C179 30 156 5 120 5Z"
          fill={COLORS.navy}
        />

        {/* Alt halka */}
        <ellipse
          cx="120"
          cy="148"
          rx="42"
          ry="8"
          fill="none"
          stroke={COLORS.navy}
          strokeWidth="5"
        />

        {/* İç beyaz daire */}
        <circle cx="120" cy="57" r="29" fill={COLORS.white} />

        {/* Çanta */}
        <rect
          x="99"
          y="49"
          width="42"
          height="27"
          rx="4"
          fill={COLORS.turquoise}
        />

        <path
          d="M108 49V44C108 40 111 38 115 38H125C129 38 132 40 132 44V49"
          fill="none"
          stroke={COLORS.turquoise}
          strokeWidth="4"
        />

        <path
          d="M100 56L120 65L140 56"
          fill="none"
          stroke={COLORS.white}
          strokeWidth="3"
        />

        <rect
          x="116"
          y="62"
          width="8"
          height="7"
          rx="1"
          fill={COLORS.white}
        />
      </svg>

      {/* Marka yazısı */}
      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          marginLeft: "15px",
          fontSize: "46px",
          lineHeight: 1,
          fontWeight: 900,
          letterSpacing: "-2px",
        }}
      >
        <span style={{ color: COLORS.navy }}>YAKINDA</span>

        <span
          style={{
            position: "relative",
            color: COLORS.turquoise,
            marginLeft: "13px",
          }}
        >
          İŞ

          
        </span>
      </div>
    </div>
  );
}

async function createJobImage(
  request: NextRequest,
  embeddedImage?: string,
) {
  const { searchParams } = request.nextUrl;

  const company = searchParams.get("company") || "Firma bilgisi";
  const position = searchParams.get("position") || "Personel";
  const location = searchParams.get("location") || "Türkiye";
  const phone = searchParams.get("phone") || "İletişim bilgisi";
  const imageUrl = embeddedImage || searchParams.get("image");

  const requirements = (
    searchParams.get("requirements") ||
    "Takım çalışmasına uyumlu|İletişimi güçlü|Sorumluluk sahibi"
  )
    .split("|")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 4);

  return new ImageResponse(
    (
      <div
        style={{
          width: "1080px",
          height: "1350px",
          display: "flex",
          flexDirection: "column",
          boxSizing: "border-box",
          overflow: "hidden",
          background: COLORS.background,
          color: COLORS.text,
          fontFamily: "Arial, sans-serif",
        }}
      >
        {/* Üst marka alanı */}
        <div
          style={{
            height: "200px",
            flexShrink: 0,
            boxSizing: "border-box",
            padding: "15px 45px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: COLORS.white,
            borderBottom: `8px solid ${COLORS.turquoise}`,
          }}
        >
          <BrandLogo />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: "50px",
              padding: "19px 30px",
              background: COLORS.navy,
              color: COLORS.white,
              fontSize: "27px",
              fontWeight: 800,
            }}
          >
            YENİ İŞ İLANI
          </div>
        </div>

        {/* Dinamik ilan görseli */}
        <div
          style={{
            height: "440px",
            flexShrink: 0,
            display: "flex",
            position: "relative",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            background: `linear-gradient(135deg, ${COLORS.navy} 0%, #0A5274 55%, ${COLORS.turquoise} 100%)`,
          }}
        >
          {/* AI veya firma görseli */}
          {imageUrl && (
            <img
              src={imageUrl}
              width="1080"
              height="440"
              alt=""
              style={{
                position: "absolute",
                inset: 0,
                width: "1080px",
                height: "440px",
                objectFit: "cover",
              }}
            />
          )}

          {/* Fotoğraf üzerindeki okunabilirlik katmanı */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              background:
                "linear-gradient(90deg, rgba(6,47,95,0.92) 0%, rgba(6,47,95,0.54) 58%, rgba(6,47,95,0.18) 100%)",
            }}
          />

          {/* Dinamik konum */}
          <div
            style={{
              position: "absolute",
              top: "34px",
              left: "58px",
              display: "flex",
              alignItems: "center",
              maxWidth: "500px",
              borderRadius: "35px",
              padding: "13px 23px",
              background: COLORS.orange,
              color: COLORS.white,
              fontSize: "28px",
              fontWeight: 900,
            }}
          >
            {location.toLocaleUpperCase("tr-TR")}
          </div>

          {/* Pozisyon */}
          <div
            style={{
              position: "absolute",
              left: "58px",
              bottom: "47px",
              width: "900px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                display: "flex",
                alignSelf: "flex-start",
                maxWidth: "920px",
                boxSizing: "border-box",
                padding: "14px 24px 17px",
                borderRadius: "16px",
                background: "rgba(6, 47, 95, 0.94)",
                color: COLORS.white,
                fontSize: position.length > 24 ? "68px" : "88px",
                lineHeight: 1,
                fontWeight: 900,
                letterSpacing: "-2px",
                boxShadow: "0 8px 25px rgba(0, 0, 0, 0.25)",
              }}
            >
              {position}
            </div>

            <div
              style={{
                display: "flex",
                marginTop: "18px",
                color: COLORS.white,
                fontSize: "34px",
                lineHeight: 1.15,
                fontWeight: 600,
                opacity: 0.95,
              }}
            >
              Ekibimize yeni çalışma arkadaşı arıyoruz
            </div>
          </div>
        </div>

        {/* İlan detayları */}
        <div
          style={{
            height: "710px",
            flexShrink: 0,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            padding: "40px 62px 34px",
            background: COLORS.white,
          }}
        >
          {/* Firma adı */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "9px",
              color: COLORS.turquoise,
              fontSize: company.length > 35 ? "31px" : "36px",
              lineHeight: 1.1,
              fontWeight: 800,
            }}
          >
            <div
              style={{
                width: "15px",
                height: "15px",
                flexShrink: 0,
                display: "flex",
                marginRight: "16px",
                borderRadius: "50%",
                background: COLORS.orange,
              }}
            />

            {company}
          </div>

          {/* Pozisyon başlığı */}
          <div
            style={{
              display: "flex",
              color: COLORS.navy,
              fontSize: position.length > 24 ? "50px" : "62px",
              lineHeight: 1.05,
              fontWeight: 900,
              letterSpacing: "-1px",
              marginBottom: "28px",
            }}
          >
            {position} aranıyor
          </div>

          {/* Aranan nitelikler */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            {requirements.map((requirement, index) => (
              <div
                key={`${requirement}-${index}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  color: COLORS.text,
                  fontSize: requirement.length > 60 ? "28px" : "33px",
                  lineHeight: 1.16,
                  fontWeight: 500,
                }}
              >
                <div
                  style={{
                    width: "15px",
                    height: "15px",
                    flexShrink: 0,
                    display: "flex",
                    marginRight: "19px",
                    borderRadius: "50%",
                    background:
                      index % 2 === 0
                        ? COLORS.orange
                        : COLORS.turquoise,
                  }}
                />

                {requirement}
              </div>
            ))}
          </div>

          {/* Alt iletişim alanı */}
          <div
            style={{
              marginTop: "auto",
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "25px 28px",
              borderRadius: "25px",
              background: "#EDF6F7",
              border: `2px solid ${COLORS.turquoise}`,
            }}
          >
            {/* Telefon */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                maxWidth: "400px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  color: COLORS.muted,
                  fontSize: "19px",
                  fontWeight: 700,
                  letterSpacing: "1px",
                }}
              >
                BAŞVURU VE İLETİŞİM
              </div>

              <div
                style={{
                  display: "flex",
                  marginTop: "7px",
                  color: COLORS.navy,
                  fontSize: "38px",
                  lineHeight: 1,
                  fontWeight: 900,
                }}
              >
                {phone}
              </div>
            </div>

            {/* Site ve slogan */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                maxWidth: "470px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  color: COLORS.navy,
                  fontSize: "29px",
                  fontWeight: 900,
                }}
              >
                yakindais.com
              </div>

              <div
                style={{
                  display: "flex",
                  marginTop: "7px",
                  color: COLORS.muted,
                  fontSize: "18px",
                  lineHeight: 1.15,
                  fontWeight: 700,
                  textAlign: "right",
                }}
              >
                Türkiye&apos;nin en yeni ve hızlı iş ilan platformu
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      width: 1080,
      height: 1350,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
      },
    },
  );
}
export async function GET(request: NextRequest) {
  return createJobImage(request);
}

export async function POST(request: NextRequest) {
  const imageBuffer = Buffer.from(await request.arrayBuffer());

  if (imageBuffer.length === 0) {
    return new Response("Görsel dosyası bulunamadı.", {
      status: 400,
    });
  }

  const mimeType =
    request.headers.get("content-type") || "image/png";

  const embeddedImage =
    `data:${mimeType};base64,${imageBuffer.toString("base64")}`;

  return createJobImage(request, embeddedImage);
}