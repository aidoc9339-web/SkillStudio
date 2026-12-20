#pragma once

#include "CoreMinimal.h"
#include "JsonObjectConverter.h"
#include "SkillAudio.generated.h"

USTRUCT(BlueprintType)
struct FSkillAudioCuesItem
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Id{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Ms{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double DurationMs{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double GainDb{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double PeakDb{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Pan{};
};

USTRUCT(BlueprintType)
struct FSkillAudioData
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Version{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double VoiceLimit{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double CeilingDb{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    TArray<FSkillAudioCuesItem> Cues{};
};

namespace SkillAudio
{
    inline bool Parse(const FString& Text, FSkillAudioData& Data)
    {
        return FJsonObjectConverter::JsonObjectStringToUStruct(Text, &Data, 0, 0) && Data.Version == 1;
    }

    inline bool Write(const FSkillAudioData& Data, FString& Text)
    {
        return FJsonObjectConverter::UStructToJsonObjectString(Data, Text);
    }
}
