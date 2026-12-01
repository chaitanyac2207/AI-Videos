import asyncio
import edge_tts

async def test():
    test_phrases = [
        ("p1_original", "పైథాన్ మెమరీ లో 25 ని ఉంచి, age అనే పేరును దానికి లింక్ చేస్తుంది."),
        ("p2_no_space", "పైథాన్ మెమరీ లో 25ని ఉంచి, age అనే పేరును దానికి లింక్ చేస్తుంది."),
        ("p3_nee", "పైథాన్ మెమరీ లో 25 నీ ఉంచి, age అనే పేరును దానికి లింక్ చేస్తుంది."),
        ("p4_value_ni", "పైథాన్ మెమరీ లో 25 value ని ఉంచి, age అనే పేరును దానికి లింక్ చేస్తుంది."),
        ("p5_iravai_aidu", "పైథాన్ మెమరీ లో ఇరవై ఐదు ని ఉంచి, age అనే పేరును దానికి లింక్ చేస్తుంది."),
        ("p6_number_ni", "పైథాన్ మెమరీ లో 25 number ని ఉంచి, age అనే పేరును దానికి లింక్ చేస్తుంది.")
    ]
    for tag, text in test_phrases:
        c = edge_tts.Communicate(text, "te-IN-MohanNeural")
        sub = []
        async for chunk in c.stream():
            if chunk["type"] == "WordBoundary":
                sub.append(chunk["text"])
        print(f"{tag}: {' '.join(sub)}")

asyncio.run(test())
