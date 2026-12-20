#pragma once

#include "CoreMinimal.h"
#include "JsonObjectConverter.h"
#include "SkillBossLab.generated.h"

USTRUCT(BlueprintType)
struct FSkillBossLabHazardsItem
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Shape{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double X{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Y{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Size{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Angle{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Spread{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double WarningMs{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double StartMs{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double EndMs{};
};

USTRUCT(BlueprintType)
struct FSkillBossLabData
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Version{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Width{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Height{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double StartX{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double StartY{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double StepMs{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Speed{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Steps{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Radius{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    TArray<FSkillBossLabHazardsItem> Hazards{};
};

namespace SkillBossLab
{
    inline bool Parse(const FString& Text, FSkillBossLabData& Data)
    {
        return FJsonObjectConverter::JsonObjectStringToUStruct(Text, &Data, 0, 0) && Data.Version == 1;
    }

    inline bool Write(const FSkillBossLabData& Data, FString& Text)
    {
        return FJsonObjectConverter::UStructToJsonObjectString(Data, Text);
    }
}
