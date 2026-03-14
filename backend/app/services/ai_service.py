import json
from openai import AsyncOpenAI
from app.config import settings
from app.utils.prompts import SYSTEM_PROMPT, build_user_prompt
from app.schemas.career_schema import CareerMatchResponse


def get_client():
    return AsyncOpenAI(api_key=settings.OPENAI_API_KEY)


async def get_career_recommendations(quiz_answers: dict) -> CareerMatchResponse:
    client = get_client()
    user_prompt = build_user_prompt(quiz_answers)
    
    response = await client.chat.completions.create(
        model="gpt-3.5-turbo",
        messages=[
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": user_prompt}
        ],
        temperature=0.7,
        max_tokens=1500,
    )
    
    content = response.choices[0].message.content
    
    try:
        json_start = content.find('{')
        json_end = content.rfind('}') + 1
        json_str = content[json_start:json_end]
        result = json.loads(json_str)
        return CareerMatchResponse(**result)
    except (json.JSONDecodeError, ValueError) as e:
        raise ValueError(f"Failed to parse AI response: {str(e)}")
