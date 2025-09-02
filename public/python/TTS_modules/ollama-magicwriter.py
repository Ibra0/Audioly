from ollama import chat
from ollama import ChatResponse
import sys

input =sys.argv[1]
def ollamagenerate(input):
    response: ChatResponse = chat(model='llama3.2', messages=[
      {
        'role': 'user',
        'content': input + "as max 500 char not more",
      },
    ])

    return response

data = ollamagenerate(input)

sys.stdout.write(data.message.content)
