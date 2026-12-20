#pragma once

#include "CoreMinimal.h"
#include "JsonObjectConverter.h"
#include "SkillMigration.generated.h"

USTRUCT(BlueprintType)
struct FSkillMigrationSkillsItem
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Id{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Name{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double X{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Y{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Z{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Radius{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Cooldown{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Damage{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Mana{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Hits{};
};

USTRUCT(BlueprintType)
struct FSkillMigrationData
{
    GENERATED_BODY()
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double Version{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Source{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    FString Target{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    double PixelsPerMeter{};
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    TArray<FSkillMigrationSkillsItem> Skills{};
};

namespace SkillMigration
{
    inline bool Parse(const FString& Text, FSkillMigrationData& Data)
    {
        return FJsonObjectConverter::JsonObjectStringToUStruct(Text, &Data, 0, 0) && Data.Version == 1;
    }

    inline bool Write(const FSkillMigrationData& Data, FString& Text)
    {
        return FJsonObjectConverter::UStructToJsonObjectString(Data, Text);
    }
}
