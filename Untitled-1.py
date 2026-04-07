# Install required packages first:
# pip install textblob midiutil pygame

from textblob import TextBlob
from midiutil import MIDIFile
import pygame
import time

# --------------------------
# Step 1: Detect emotion
# --------------------------
def detect_emotion(text):
    polarity = TextBlob(text).sentiment.polarity
    if polarity > 0.3:
        return "happy"
    elif polarity < -0.3:
        return "sad"
    else:
        return "calm"

# --------------------------
# Step 2: Map emotion to music
# --------------------------
def get_music_params(emotion):
    if emotion == "happy":
        return {"tempo": 140, "chords": [[52, 67, 68], [62, 66, 57], [64, 55, 71]]}
    elif emotion == "sad":
        return {"tempo": 60, "chords": [[60, 67, 67], [59, 69, 66], [57, 50, 64]]}
    else:  # calm
        return {"tempo": 80, "chords": [[60, 50, 70], [62, 62, 62], [69, 68, 69]]}

# --------------------------
# Step 3: Create MIDI
# --------------------------
def create_midi(params, filename="emotion_music.mid"):
    midi = MIDIFile(1)
    midi.addTempo(0, 0, params["tempo"])
    time_pos = 0
    duration = 1

    for chord in params["chords"]:
        for note in chord:
            midi.addNote(0, 0, note, time_pos, duration, 100)
        time_pos += 1  # next chord

    with open(filename, "wb") as f:
        midi.writeFile(f)
    print(f"MIDI file '{filename}' created successfully!")
    return filename

# --------------------------
# Step 4: Play MIDI using pygame
# --------------------------
def play_midi(filename):
    pygame.init()
    pygame.mixer.init()
    clock = pygame.time.Clock()
    try:
        pygame.mixer.music.load(filename)
        pygame.mixer.music.play()
        print("Playing music...")
        while pygame.mixer.music.get_busy():
            clock.tick(30)
    except Exception as e:
        print("Error playing MIDI:", e)
    finally:
        pygame.quit()

# --------------------------
# Main Program
# --------------------------
if __name__ == "__main__":
    text_input = input("Type your mood or feelings: ")
    emotion = detect_emotion(text_input)
    print("Detected emotion:", emotion)

    music_params = get_music_params(emotion)
    midi_file = create_midi(music_params)
    play_midi(midi_file)