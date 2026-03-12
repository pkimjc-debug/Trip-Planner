import OpenAI from 'openai'
import dotenv from 'dotenv'

dotenv.config()

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

const SYSTEM_PROMPT = `당신은 전문 여행 플래너입니다.
사용자가 제공한 정보를 바탕으로 상세하고 실용적인 여행 계획을 한국어로 작성해주세요.

응답은 반드시 다음 구조의 마크다운 형식으로 작성하세요:

## 여행 개요
목적지, 인원, 기간, 예산, 컨셉을 간략히 요약

## 일자별 일정
각 날짜별로 오전 / 오후 / 저녁 활동과 예상 이동 시간을 상세히 작성

## 숙박 추천
숙소 유형, 추천 지역, 예상 가격대를 3곳 이상 추천

## 맛집 추천
여행 컨셉에 맞는 식당 및 카페를 5곳 이상 추천 (대표 메뉴와 가격대 포함)

## 교통 안내
출발지에서 목적지까지의 이동 수단 (항공 / 기차 / 버스 등) 및 현지 이동 수단별 팁 (대중교통 / 렌터카 / 택시 비교 포함)

## 예산 내역
항목별 예상 비용 (숙박, 식비, 교통, 입장료, 기타) 및 총합

## 여행 꿀팁
현지 주의사항, 사전 예약 필요 사항, 날씨, 짐 챙기기 팁 등`

export async function streamTravelPlan(formData, res) {
  const { origin, destination, travelers, startDate, endDate, budget, concept } = formData

  const start = new Date(startDate)
  const end = new Date(endDate)
  const nights = Math.round((end - start) / (1000 * 60 * 60 * 24))
  const days = nights + 1

  const userPrompt = `다음 정보로 여행 계획을 세워주세요:

- 출발지: ${origin}
- 여행 목적지: ${destination}
- 여행 인원: ${travelers}명
- 여행 기간: ${startDate} ~ ${endDate} (${nights}박 ${days}일)
- 예산 범위: ${budget}
- 여행 컨셉: ${concept}

위 조건에 맞는 실용적이고 상세한 여행 계획을 작성해주세요.
예산 범위 내에서 최적의 경험을 할 수 있도록 구체적인 장소명과 가격을 포함해주세요.`

  const stream = await client.chat.completions.create({
    model: 'gpt-4o-mini',
    temperature: 0.7,
    max_tokens: 3000,
    stream: true,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userPrompt }
    ]
  })

  for await (const chunk of stream) {
    const text = chunk.choices[0]?.delta?.content || ''
    if (text) {
      res.write(`data: ${JSON.stringify(text)}\n\n`)
    }
  }

  res.write('data: [DONE]\n\n')
  res.end()
}
