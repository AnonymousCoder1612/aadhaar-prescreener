import asyncio
import random
from google.genai.errors import APIError


async def call_gemini_with_retry(fn, max_retries=4):
    for attempt in range(max_retries):
        try:
            result = fn()
            if asyncio.iscoroutine(result):
                return await result
            return result
        except APIError as e:
            code = getattr(e, "code", None) or getattr(e, "status_code", None)
            if code not in (429, 500, 503, 504) or attempt == max_retries - 1:
                raise
            delay = (1.5 ** attempt) + random.uniform(0.1, 0.6)
            await asyncio.sleep(delay)
